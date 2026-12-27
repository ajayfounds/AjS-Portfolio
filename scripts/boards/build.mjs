// Puts engine.js, bar.css and each board's stops into the board files: node scripts/boards/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const at = (p) => new URL(p, import.meta.url);
const engine = readFileSync(at("engine.js"), "utf8");
const bar = `<style id="bar">\n${readFileSync(at("bar.css"), "utf8")}</style>\n`;
const boards = JSON.parse(readFileSync(at("stops.json"), "utf8"));
for (const [file, config] of Object.entries(boards)) {
  const path = at(`../../public/case/${file}.html`);
  const html = readFileSync(path, "utf8").replace(/<style id="bar">[\s\S]*?<\/style>\r?\n/, "");
  const from = html.lastIndexOf("<script>"), to = html.lastIndexOf("</script>");
  if (from < 0 || to < from) throw new Error(`no script in ${file}`);
  const code = engine.replace("/*BOARD*/", () => JSON.stringify(config));
  writeFileSync(path, `${html.slice(0, from)}${bar}<script>\n${code}${html.slice(to)}`);
  console.log(file, config.stops.length, "stops");
}
