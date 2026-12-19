"use client";

/**
 * Markdown that renders as it streams, for AjayLLM answers.
 * Ported from the 21st.dev "streaming-message" component: the same safe block
 * and inline parsers (no HTML injection, half-typed markup tolerated, finished
 * blocks memoised, a caret on the tail). Tailwind classes and the tone system
 * became plain CSS (.sm-*) in globals.css; the code block uses inline icons.
 */

import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* ── block parser ─────────────────────────────────────────────── */
interface ListItem { text: string; children: ListBlock | null }
interface ListBlock { type: "list"; ordered: boolean; start: number; items: ListItem[] }
type Block =
  | { type: "heading"; level: 1 | 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | { type: "hr" }
  | { type: "code"; language: string; code: string; open: boolean }
  | { type: "table"; head: string[]; align: ("left" | "center" | "right")[]; rows: string[][] }
  | ListBlock;
interface ParsedBlock { raw: string; block: Block }

const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([\w+#.-]*)/;
const HEADING = /^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
const HR = /^ {0,3}([-*_])(\s*\1){2,}\s*$/;
const QUOTE = /^ {0,3}>\s?(.*)$/;
const LIST_ITEM = /^(\s*)([-*+•]|\d{1,9}[.)])\s+(.*)$/;
const TABLE_SEP = /^\s*\|?\s*:?-{1,}:?\s*(\|\s*:?-{1,}:?\s*)*\|?\s*$/;
// a trailing line that is only the start of a token is held back while streaming, so "##" never shows as text
const BARE_MARKER = /^\s*(#{1,6}|[-*+>]|[-*_]{2}|\d{1,9}[.)]?|`{1,2}|~{1,2}|\|)\s*$/;

function splitRow(line: string): string[] {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
}
const isBlockStart = (l: string) => FENCE.test(l) || HEADING.test(l) || HR.test(l) || QUOTE.test(l) || LIST_ITEM.test(l);

function buildList(rows: { depth: number; ordered: boolean; start: number; text: string }[]): ListBlock {
  const root: ListBlock = { type: "list", ordered: rows[0].ordered, start: rows[0].start, items: [] };
  const stack: { depth: number; list: ListBlock }[] = [{ depth: rows[0].depth, list: root }];
  for (const row of rows) {
    while (stack.length > 1 && row.depth < stack[stack.length - 1].depth) stack.pop();
    let top = stack[stack.length - 1];
    if (row.depth > top.depth && top.list.items.length > 0) {
      const parent = top.list.items[top.list.items.length - 1];
      if (!parent.children) parent.children = { type: "list", ordered: row.ordered, start: row.start, items: [] };
      top = { depth: row.depth, list: parent.children };
      stack.push(top);
    }
    top.list.items.push({ text: row.text, children: null });
  }
  return root;
}

export function parseMarkdownBlocks(source: string, partial = false): ParsedBlock[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  if (partial && lines.length > 0 && BARE_MARKER.test(lines[lines.length - 1])) lines.pop();
  const out: ParsedBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") { i++; continue; }

    const fence = FENCE.exec(line);
    if (fence) {
      const marker = fence[1];
      const body: string[] = [];
      let j = i + 1, open = true;
      while (j < lines.length) {
        const t = lines[j].trim();
        if (t.startsWith(marker[0].repeat(marker.length)) && t.replace(new RegExp(`\\${marker[0]}`, "g"), "") === "") { open = false; break; }
        body.push(lines[j]); j++;
      }
      out.push({ raw: lines.slice(i, open ? j : j + 1).join("\n") + (open ? "\u0000open" : ""), block: { type: "code", language: fence[2].toLowerCase(), code: body.join("\n"), open } });
      i = open ? j : j + 1;
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      out.push({ raw: line, block: { type: "heading", level: Math.min(3, heading[1].length) as 1 | 2 | 3, text: heading[2] } });
      i++; continue;
    }
    if (HR.test(line)) { out.push({ raw: line, block: { type: "hr" } }); i++; continue; }
    if (QUOTE.test(line)) {
      const body: string[] = []; let j = i;
      while (j < lines.length && QUOTE.test(lines[j])) { body.push(QUOTE.exec(lines[j])![1]); j++; }
      out.push({ raw: lines.slice(i, j).join("\n"), block: { type: "quote", text: body.join("\n") } });
      i = j; continue;
    }
    if (LIST_ITEM.test(line)) {
      const rows: { depth: number; ordered: boolean; start: number; text: string }[] = [];
      let j = i;
      while (j < lines.length) {
        const m = LIST_ITEM.exec(lines[j]);
        if (m) {
          const ordered = /\d/.test(m[2]);
          rows.push({ depth: Math.floor(m[1].replace(/\t/g, "  ").length / 2), ordered, start: ordered ? parseInt(m[2], 10) : 1, text: m[3] });
          j++;
        } else if (lines[j].trim() !== "" && /^\s{2,}/.test(lines[j]) && rows.length > 0) {
          rows[rows.length - 1].text += ` ${lines[j].trim()}`; j++;
        } else break;
      }
      out.push({ raw: lines.slice(i, j).join("\n"), block: buildList(rows) });
      i = j; continue;
    }
    const next = lines[i + 1];
    const isTable = line.includes("|") && next !== undefined && TABLE_SEP.test(next);
    const pendingTable = partial && line.trim().startsWith("|") && i === lines.length - 1;
    if (isTable || pendingTable) {
      const head = splitRow(line);
      const align = isTable
        ? splitRow(next).map((c) => (c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : ("left" as const)))
        : head.map(() => "left" as const);
      const rows: string[][] = [];
      let j = isTable ? i + 2 : i + 1;
      while (j < lines.length && lines[j].includes("|") && lines[j].trim() !== "") { rows.push(splitRow(lines[j])); j++; }
      out.push({ raw: lines.slice(i, j).join("\n"), block: { type: "table", head, align, rows } });
      i = j; continue;
    }
    const body: string[] = [line];
    let j = i + 1;
    while (j < lines.length && lines[j].trim() !== "" && !isBlockStart(lines[j])) { body.push(lines[j]); j++; }
    out.push({ raw: body.join("\n"), block: { type: "paragraph", text: body.join("\n") } });
    i = j;
  }
  return out;
}

/* ── inline parser ────────────────────────────────────────────── */
type Inline =
  | { t: "text"; v: string } | { t: "code"; v: string } | { t: "strong"; c: Inline[] }
  | { t: "em"; c: Inline[] } | { t: "link"; href: string | null; c: Inline[] } | { t: "br" };

const SAFE_URL = /^(https?:\/\/|mailto:|\/(?!\/)|#|\.{1,2}\/)/i;

function findClose(s: string, marker: string, from: number): number {
  let k = from;
  while (k < s.length) {
    const at = s.indexOf(marker, k);
    if (at === -1) return -1;
    if (marker === "*" && (s[at + 1] === "*" || s[at - 1] === "*")) { k = at + 2; continue; }
    if (at > from && s[at - 1] !== " ") return at;
    k = at + 1;
  }
  return -1;
}

/* with `partial`, an unclosed marker styles the rest instead of printing raw asterisks */
function parseInline(s: string, partial: boolean): Inline[] {
  const out: Inline[] = [];
  let buf = "";
  const flush = () => { if (buf) out.push({ t: "text", v: buf }); buf = ""; };
  let i = 0;
  while (i < s.length) {
    const ch = s[i], rest = s.length - i;
    if (ch === "\\" && rest > 1 && /[`*_[\]()#|>-]/.test(s[i + 1])) { buf += s[i + 1]; i += 2; continue; }
    if (ch === "\n") {
      if (buf.endsWith("  ")) { buf = buf.trimEnd(); flush(); out.push({ t: "br" }); } else buf = `${buf.trimEnd()} `;
      i++; continue;
    }
    if (ch === "`") {
      const end = s.indexOf("`", i + 1);
      if (end !== -1) { flush(); out.push({ t: "code", v: s.slice(i + 1, end) }); i = end + 1; continue; }
      if (partial) { flush(); if (rest > 1) out.push({ t: "code", v: s.slice(i + 1) }); return out; }
    }
    const double = s.startsWith("**", i) || s.startsWith("__", i);
    if (double && rest > 2 && s[i + 2] !== " ") {
      const marker = s.slice(i, i + 2);
      const end = s.indexOf(marker, i + 2);
      if (end !== -1) { flush(); out.push({ t: "strong", c: parseInline(s.slice(i + 2, end), false) }); i = end + 2; continue; }
      if (partial) { flush(); out.push({ t: "strong", c: parseInline(s.slice(i + 2), true) }); return out; }
    }
    if (double && rest === 2 && partial) { flush(); return out; }
    const wordUnderscore = ch === "_" && /\w/.test(s[i - 1] ?? "");
    if ((ch === "*" || ch === "_") && !double && !wordUnderscore && rest > 1 && s[i + 1] !== " ") {
      const end = findClose(s, ch, i + 1);
      if (end !== -1) { flush(); out.push({ t: "em", c: parseInline(s.slice(i + 1, end), false) }); i = end + 1; continue; }
      if (partial) { flush(); out.push({ t: "em", c: parseInline(s.slice(i + 1), true) }); return out; }
    }
    if ((ch === "*" || ch === "_") && rest === 1 && partial && !wordUnderscore) { flush(); return out; }
    if (ch === "[") {
      const close = s.indexOf("]", i + 1);
      if (close !== -1 && s[close + 1] === "(") {
        const end = s.indexOf(")", close + 2);
        if (end !== -1) {
          flush();
          const url = s.slice(close + 2, end).trim().split(/\s+/)[0] ?? "";
          out.push({ t: "link", href: SAFE_URL.test(url) ? url : null, c: parseInline(s.slice(i + 1, close), false) });
          i = end + 1; continue;
        }
        if (partial) { flush(); out.push({ t: "link", href: null, c: parseInline(s.slice(i + 1, close), false) }); return out; }
      }
      if (partial && (close === -1 || close === s.length - 1)) {
        flush(); out.push(...parseInline(s.slice(i + 1, close === -1 ? undefined : close), true)); return out;
      }
    }
    buf += ch; i++;
  }
  flush();
  return out;
}

/* ── rendering ────────────────────────────────────────────────── */
const Caret = () => <span className="sm-caret" aria-hidden="true" />;

function renderInline(nodes: Inline[], key = ""): ReactNode[] {
  return nodes.map((n, idx) => {
    const k = `${key}${idx}`;
    switch (n.t) {
      case "text": return n.v;
      case "br": return <br key={k} />;
      case "code": return <code key={k} className="sm-code">{n.v}</code>;
      case "strong": return <strong key={k}>{renderInline(n.c, `${k}.`)}</strong>;
      case "em": return <em key={k}>{renderInline(n.c, `${k}.`)}</em>;
      case "link": {
        const children = renderInline(n.c, `${k}.`);
        if (!n.href) return <span key={k}>{children}</span>;
        const external = /^https?:/i.test(n.href);
        return (
          <a key={k} href={n.href} className="sm-link" target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined}>
            {children}
          </a>
        );
      }
    }
  });
}

const Inlines = ({ text, partial, caret }: { text: string; partial: boolean; caret: boolean }) => (
  <>{renderInline(parseInline(text, partial))}{caret && <Caret />}</>
);

function CodeBlock({ code, language, open, caret }: { code: string; language: string; open: boolean; caret: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { return; }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  const lines = code.split("\n");
  return (
    <figure className="sm-pre">
      <figcaption className="sm-pre__bar">
        <span>{language || "text"}{open && <span className="sm-pre__live"> · writing</span>}</span>
        <button type="button" onClick={copy} aria-label={copied ? "Copied" : `Copy ${language || "code"}`}>{copied ? "Copied" : "Copy"}</button>
      </figcaption>
      <pre><code>{lines.map((ln, idx) => <span key={idx}>{ln}{caret && idx === lines.length - 1 && <Caret />}{"\n"}</span>)}</code></pre>
    </figure>
  );
}

function ListView({ list, caretPath, partial }: { list: ListBlock; caretPath: boolean; partial: boolean }) {
  const Tag = list.ordered ? "ol" : "ul";
  return (
    <Tag className="sm-list" start={list.ordered && list.start !== 1 ? list.start : undefined}>
      {list.items.map((item, idx) => {
        const last = idx === list.items.length - 1;
        return (
          <li key={idx}>
            <span className="sm-list__mark" aria-hidden="true">{list.ordered ? `${list.start + idx}.` : <i />}</span>
            <Inlines text={item.text} partial={partial && last} caret={caretPath && last && !item.children} />
            {item.children && <ListView list={item.children} caretPath={caretPath && last} partial={partial && last} />}
          </li>
        );
      })}
    </Tag>
  );
}

const BlockView = memo(
  function BlockView({ block, tail, enter }: { block: Block; raw: string; tail: boolean; enter: boolean }) {
    const wrap = (node: ReactNode) => <div className={enter ? "sm-in" : undefined}>{node}</div>;
    switch (block.type) {
      case "heading": {
        const H = `h${block.level + 2}` as "h3" | "h4" | "h5";
        return wrap(<H className="sm-h"><Inlines text={block.text} partial={tail} caret={tail} /></H>);
      }
      case "paragraph": return wrap(<p className="sm-p"><Inlines text={block.text} partial={tail} caret={tail} /></p>);
      case "quote": return wrap(<blockquote className="sm-quote"><Inlines text={block.text} partial={tail} caret={tail} /></blockquote>);
      case "hr": return wrap(<hr className="sm-hr" />);
      case "list": return wrap(<ListView list={block} caretPath={tail} partial={tail} />);
      case "code": return wrap(<CodeBlock code={block.code} language={block.language} open={block.open} caret={tail && block.open} />);
      case "table":
        return wrap(
          <div className="sm-table">
            <table>
              <thead><tr>{block.head.map((h, idx) => <th key={idx} style={{ textAlign: block.align[idx] ?? "left" }}>{renderInline(parseInline(h, false))}</th>)}</tr></thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r}>
                    {block.head.map((_, c) => (
                      <td key={c} style={{ textAlign: block.align[c] ?? "left" }}>{renderInline(parseInline(row[c] ?? "", tail && r === block.rows.length - 1))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
    }
  },
  // finished blocks keep the same source on every chunk, so only the tail re-renders
  (a, b) => a.raw === b.raw && a.tail === b.tail && a.enter === b.enter
);

export default function StreamingMessage({ content, streaming = false }: { content: string; streaming?: boolean }) {
  const blocks = useMemo(() => parseMarkdownBlocks(content, streaming), [content, streaming]);
  // announce the start and the end of a response, never individual tokens
  const [announce, setAnnounce] = useState({ streaming, message: "" });
  if (announce.streaming !== streaming) setAnnounce({ streaming, message: streaming ? "Response started" : "Response complete" });

  return (
    <article className="sm" aria-busy={streaming || undefined} aria-label="AjayLLM answer">
      {blocks.map((b, idx) => (
        <BlockView key={`${idx}:${b.block.type}`} block={b.block} raw={b.raw} tail={streaming && idx === blocks.length - 1} enter={streaming} />
      ))}
      {streaming && blocks.length === 0 && <p className="sm-p"><Caret /></p>}
      <p className="sr-only" role="status" aria-live="polite">{announce.message}</p>
    </article>
  );
}
