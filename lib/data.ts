export const site = {
  name: "Ajay Srivastava",
  brand: "HAZEL Verse",
  initials: "AS",
  role: "Product Designer",
  affiliation: "B.Tech CSE @ JSSATEN",
  affiliationShort: "BTech @JSSATEN '26",
  location: "Noida / New Delhi",
  status: "Open to work",
  email: "ajaysriacads@gmail.com",
  statement: "A Product designer who values Business metrics, thinks in systems, and believes in shipping instead of handoff.",
  bioLine: "Previous intern @Shyphan AI Solutions \ @GDG-New Delhi @Edunet Foundation \ @JSSATEN-PFC @WoB '25 @GSSoC '24",
  previous: {
    label: "Previous intern",
    orgs: [
      "Shyphan AI Solutions",
      "GDG-New Delhi",
      "Edunet Foundation",
      "JSSATEN-PFC",
      "WoB '25",
      "GSSoC '24"
    ]
  },
  resume: "https://drive.google.com/drive/folders/1ubwRKMBcEwVtMqChtsGpimKhS2QcK10x"
};

export type ExploreLink = { num: string; label: string; href: string };

// Each nav item is now its own page/route (not a scroll target)
export const explore: ExploreLink[] = [
  { num: "01", label: "My Work", href: "/" },
  { num: "02", label: "About Me", href: "/about" },
  { num: "03", label: "Experience", href: "/experience" },
  { num: "04", label: "Skills", href: "/skills" },
  // Services archived for now — page kept at /services, pulled from nav. Restore when reworked.
  { num: "05", label: "Playground", href: "/playground" }
  // Visitor Gallery archived (lib/archive.ts). Restore: { num: "06", label: "Visitor Gallery", href: "/visitor-gallery" }
];

// Playground — side builds and experiments that live on their own links.
// Add one object per link; each renders as a card that opens in a new tab.
export type PlayLink = {
  title: string;
  desc: string;
  href: string;
  tag?: string;   // short kind label, e.g. "Prototype", "Tool", "Game"
  img?: string;   // 16:10 screenshot in /public/play
  color?: string; // the project's own colour, used for its tape and hover glow
};

export const playground: PlayLink[] = [
  { title: "Product design field guide", desc: "301 product terms in plain words, with a drill to practise them.", href: "https://metrixxlr8.vercel.app", tag: "Tool", img: "/play/field-guide.webp", color: "#2f6b45" },
  { title: "The Cartographer", desc: "A quiet browser game about finishing someone else’s map.", href: "https://theoldtales.vercel.app/", tag: "Game", img: "/play/cartographer.webp", color: "#c8862f" },
  { title: "Zap", desc: "A landing page with a 3D mascot you can poke.", href: "https://claude.ai/artifact/Pjj4RpmHnedzFo5XjEmtmu", tag: "Landing page", img: "/play/zap.webp", color: "#0a5cff" },
  { title: "Wayfare", desc: "Pin the places you went and read the trip back on a globe.", href: "https://claude.ai/artifact/QdEg6PccRd9KmW5JVTxv7c", tag: "Web app", img: "/play/wayfare.webp", color: "#b9472f" },
  { title: "Layali", desc: "Dubai stays, where the city turns from day to night as you scroll.", href: "https://claude.ai/artifact/1hXgoc6QcZTjPuFGjz7ET3", tag: "Website", img: "/play/layali.webp", color: "#2b2577" },
  { title: "Link Adda", desc: "A link-in-bio page that shows who’s visiting, live.", href: "https://linkadda.vercel.app/", tag: "Web app", img: "/play/link-adda.webp", color: "#e0b400" }
];

export type Outbound = { label: string; href: string; icon: "email" | "linkedin" | "behance" | "x" | "instagram" };

// Resume lives in the sidebar header button now, not in this list
export const outbound: Outbound[] = [
  { label: "Email", icon: "email", href: "mailto:ajaysriacads@gmail.com" },
  { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/ajaysri8" },
  { label: "Behance", icon: "behance", href: "https://behance.net/ajay_srivastava" },
  { label: "X", icon: "x", href: "https://x.com/hazel_creates" },
  { label: "Instagram", icon: "instagram", href: "https://instagram.com/hazel_creates" }
];

export const latestLog = {
  date: "Nov 8, 2026",
  // bracketed names become styled inline links in LatestLog.tsx
  text: "Currently deep in a Blinkit feature case study... dissecting the edge cases most designers skip over: promo code conflicts when multiple offers stack or cancel each other out, and substitution logic when items go out of stock mid-order. The focus is on designing recovery flows that feel considered, not bolted on."
};

// The three headings in My Work, in the order they appear
export type WorkGroup = "product" | "thinking" | "build";
export const workGroups: { key: WorkGroup; title: string }[] = [
  { key: "product", title: "Product" },
  { key: "thinking", title: "Product thinking" },
  { key: "build", title: "Web and AI build" }
];

export type Project = {
  num: string;
  name: string;
  cat: string;
  tags: string[];
  status: "Shipped" | "In progress" | "Case study";
  href: string;
  caseHref?: string; // internal case-study route, if one exists
  live?: boolean;    // has a live, interactive experience — shows an "Experience LIVE" badge
  locked?: boolean;  // still in progress — render view-only, not clickable
  hidden?: boolean;  // archived — kept in data but not rendered in the Work grid
  group?: WorkGroup; // which heading the card sits under in My Work
  rank?: number;     // position inside its group; lower first, unranked keep data order
  img: string;
  imgRatio?: string; // card thumbnail shown at its own proportions, never cropped
  desc: string;
  role: string;
  team: string;
  timeframe: string;
};

export const projects: Project[] = [
  {
    num: "01",
    group: "product",
    name: "Wanderly",
    cat: "Travel & Tourism Planner",
    tags: ["UX/UI", "Product"],
    status: "Case study",
    href: "https://www.behance.net/gallery/247912507/Wanderly",
    caseHref: "/work/wanderly",
    img: "/me/thumbnail_wanderly.gif",
    desc: "An AI travel planner that turns scattered research into **one day-by-day itinerary**, from the first idea to the last stop, designed end to end for **iOS and Android**.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2025"
  },
  {
    num: "02",
    group: "product",
    name: "CredCare",
    cat: "FinTech Credit Recovery",
    tags: ["Product", "UX/UI"],
    status: "Case study",
    href: "https://www.behance.net/gallery/246375825/Credcare-FinTech-Credit-Recovery-App",
    caseHref: "/work/credcare",
    live: true,
    img: "/me/card_credcare.png",
    imgRatio: "1508 / 1043",
    desc: "Built for people who hide their credit app on **page 3** of their phone. Shaped by **5+ interviews**: every score arrives with its reason and **one payment** to make today. Live prototype.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2025"
  },
  {
    num: "03",
    group: "thinking",
    rank: 6,
    name: "Payment Limbo",
    cat: "UPI Failure & Anxiety Recovery",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "https://www.behance.net/gallery/245200333/UPI-Failure-Recovery-System",
    caseHref: "/work/upi-failure-recovery",
    live: true,
    img: "/me/card_paymentlimbo.png",
    imgRatio: "1508 / 1043",
    desc: "UPI moves **24 billion+** payments a month, and when one hangs people pay twice. **11 screens** that say what's happening while the bank stays silent, designed and prototyped in **7 days**.",
    role: "Product Designer, Researcher",
    team: "Solo",
    timeframe: "2026"
  },
  {
    num: "04",
    group: "build",
    name: "MONALISA",
    cat: "Fashion Ecommerce",
    tags: ["UX/UI", "Web"],
    status: "Case study",
    href: "/work/monalisa",
    caseHref: "/work/monalisa",
    img: "/me/thumbnail_monalisa.webp",
    desc: "A full fashion storefront in **15 screens**, from the home page to the order confirmation, built so trust shows on every page and buying feels like the obvious next step.",
    role: "UI/UX Designer",
    team: "Duo",
    timeframe: "2026"
  },
  // Archived — restore by removing `hidden: true`
  {
    num: "05",
    name: "DigiAgency",
    cat: "Digital Agency Website",
    tags: ["UX/UI", "Web"],
    status: "Case study",
    href: "https://www.behance.net/gallery/244405129/Digital-Agency-Website",
    caseHref: "/work/digiagency",
    hidden: true,
    img: "/me/thumbnail_digiagency.webp",
    desc: "A strategic redesign for a digital agency ... a website that acts as credibility engine, storytelling platform and lead-generation system.",
    role: "UI/UX Designer",
    team: "Solo",
    timeframe: "2026"
  },
  // Real Estate Dashboard — KoRnt.prm case study
  {
    num: "05",
    group: "build",
    name: "Real Estate Dashboard",
    cat: "PropTech · Cairo",
    tags: ["Product", "Dashboard", "UX/UI"],
    status: "Case study",
    href: "/work/real-estate",
    caseHref: "/work/real-estate",
    img: "/me/thumbnail_realestate.webp",
    desc: "Product and brand for a Cairo brokerage running deals on WhatsApp and spreadsheets. A dashboard that answers **3 questions in 5 seconds**, designed solo in **4 weeks** for desktop, tablet, phone and watch.",
    role: "Product Designer",
    team: "Duo",
    timeframe: "2026"
  },
  // Cars24 Sell Car — independent concept
  {
    num: "06",
    group: "thinking",
    rank: 4,
    name: "Cars24 Sell Car",
    cat: "Automotive · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/cars24",
    caseHref: "/work/cars24",
    img: "/me/card_cars24.png",
    imgRatio: "1778 / 1200",
    desc: "**4 in 10** sellers get a final offer below the online price. **6 condition questions** and a visible variant now come before booking, so a **15–20%** variant price swing surfaces on the phone, not at the doorstep.",
    role: "Product Designer, Researcher",
    team: "Solo",
    timeframe: "2026"
  },
  // IRCTC Refund Clarity — independent concept
  {
    num: "07",
    group: "thinking",
    rank: 5,
    name: "IRCTC Refund Clarity",
    cat: "Rail · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/refund-clarity",
    caseHref: "/work/refund-clarity",
    img: "/me/card_irctc.png",
    imgRatio: "1685 / 1200",
    desc: "A late train still means a **17-reason** form and a deadline that moves. On a late ticket, **3 decisions become 1 tap**, in a system that sells **53 crore** tickets a year.",
    role: "Product Designer, Researcher",
    team: "Solo",
    timeframe: "2026"
  },
  // The Cartographer — a playable 3D browser game, built with Claude
  {
    num: "08",
    group: "build",
    name: "The Cartographer",
    cat: "3D browser game · Built with AI",
    tags: ["AI builder", "Game", "AI direction"],
    status: "Shipped",
    href: "https://theoldtales.vercel.app",
    caseHref: "/work/cartographer",
    live: true,
    img: "/me/thumbnail_cartographer.webp",
    desc: "A playable 3D browser game: **5 zones**, **5 puzzles** and **19 landmarks** on a map that fills in as you explore. I directed it and drew the look; Claude wrote it in Three.js.",
    role: "Director, AI builder",
    team: "Me + Claude",
    timeframe: "2026"
  },
  // PhonePe AutoPay — independent concept
  {
    num: "09",
    group: "thinking",
    rank: 1,
    name: "PhonePe AutoPay",
    cat: "Fintech · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/autopay",
    caseHref: "/work/autopay",
    img: "/me/card_autopay.jpg",
    imgRatio: "612 / 408",
    desc: "A **₹1 trial** turned into **₹699** the same day, and stopping the AutoPay still left the plan running. **7 screens** that show what you agreed to and what stopping actually stops.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2026"
  },
  // Uber Auto fare clarity — independent concept
  {
    num: "10",
    group: "thinking",
    rank: 3,
    name: "Uber Auto",
    cat: "Mobility · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/uber-auto",
    caseHref: "/work/uber-auto",
    img: "/me/card_uber.webp",
    imgRatio: "1920 / 1080",
    desc: "In **100** recent one-star reviews, **35** were about the fare going up or the driver asking for more. **8 screens** put one itemized bill, with a reason for every change, on the rider's and the driver's phone.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2026"
  },
  // MakeMyTrip arrival assurance — independent concept
  {
    num: "11",
    group: "thinking",
    rank: 2,
    name: "MakeMyTrip",
    cat: "Travel · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/makemytrip",
    caseHref: "/work/makemytrip",
    img: "/me/card_mmt.webp",
    imgRatio: "1440 / 1040",
    desc: "**42** public accounts of hotel stays gone wrong. In **11**, the hotel was full or cancelled the same day. **6 screens** and a support desk show what's known about the room, and who's helping when it's gone.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2026"
  },
  // Zomato Maybes — independent concept
  {
    num: "12",
    group: "thinking",
    rank: 0,
    name: "Zomato Maybes",
    cat: "Food delivery · Independent concept",
    tags: ["Product thinking", "Research"],
    status: "Case study",
    href: "/work/zomato",
    caseHref: "/work/zomato",
    img: "/me/card_zomato.webp",
    imgRatio: "3280 / 1440",
    desc: "Someone opens a dish twice, adds it, takes it out, and searches from scratch the next evening. Across **7 screens**, up to **3 dishes** they nearly ordered come back, each checked for stock and delivery time first.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2026"
  },
  // Archived — restore by removing `hidden: true` (same pattern as Sage below)
  {
    num: "06",
    name: "Blinkit Case Study",
    cat: "New category addition",
    tags: ["Product", "Research"],
    status: "In progress",
    href: "#",
    locked: true,
    hidden: true,
    img: "/me/locked_BlinkIT.webp",
    desc: "A recovery system for the in-between moment when a UPI payment fails ... designed around the anxiety of not knowing where your money went.",
    role: "Product Designer, Researcher",
    team: "Solo",
    timeframe: "2026"
  },
  // Archived — kept for later, hidden from the Work grid for now
  {
    num: "07",
    name: "Sage",
    cat: "Finance Management App",
    tags: ["Product"],
    status: "Case study",
    href: "https://www.figma.com/deck/B6zOrRY4Hy4307YfHVDWbO/STRsage?node-id=1-96&t=xCvQR6O70cwHLAHk-1",
    hidden: true,
    img: "/me/thumbnail_Sage.webp",
    desc: "A behavior-driven finance app built around \"Pulse\" ... a feature that nudges spending habits instead of just tracking them.",
    role: "Product Designer",
    team: "Solo",
    timeframe: "2026"
  }
];

export type Experience = {
  period: string;
  role: string;
  org: string;        // "Company · Internship/Part-time"
  location: string;
  desc: string[];     // exact bullet points (verbatim) — shown on the Experience page
  blurb: string;      // short 1–2 liner — shown on the About "Journey" card
  short: string;      // chip label for the Journey timeline
  accent: string;     // vibrant fill for the Journey mini card
  fg: string;         // complementary light text on that fill
  icon: string;       // fallback glyph if the logo image is missing
  logo: string;       // /logos/*.jpg
};

export const experience: Experience[] = [
  {
    period: "Apr 2026 — Jun 2026",
    role: "Product Designer",
    org: "Shyphan AI Solutions · Internship",
    location: "Noida, India · On-site",
    desc: [
      "Designed and optimized 30+ high-fidelity mobile screens for urgent, scheduled, follow-up, and video consultations, reducing booking complexity through intuitive multi-step user journeys.",
      "Designed a patient healthcare ecosystem spanning 7 core modules, 120+ screens, and 100+ user flows, including teleconsultation, medical records, home healthcare marketplace, digital wallet, and patient profile management.",
      "Created reusable design system components, interaction patterns, and responsive UI layouts in Figma, improving design consistency and accelerating developer handoff."
    ],
    blurb: "Designed a 120+ screen patient-care app end to end.",
    short: "Shyphan AI",
    accent: "#ea580c",
    fg: "#ffffff",
    icon: "S",
    logo: "/logos/shyphan.jpg"
  },
  {
    period: "Mar 2025 — Oct 2025",
    role: "Designer",
    org: "GDG (formerly GDSC) - New Delhi · Part-time",
    location: "Delhi, India · Hybrid",
    desc: [
      "Designed the website for GDSC Ace event (in collaboration with GDSC Wow and Delhi Kotlin User Group) with my fellow mates.",
      "Designed 30+ event creatives, 25+ social media posts, and promotional materials for the New Delhi chapter’s tech events, workshops, and hackathons.",
      "Developed a consistent visual identity across Instagram, LinkedIn, and print collaterals that aligned with Google’s design language while reflecting the chapter’s local community tone.",
      "Collaborated closely with the core team and event leads to deliver time-bound design assets for speaker sessions, study jams, and community outreach campaigns."
    ],
    blurb: "Event website + 55 creatives for the Delhi chapter.",
    short: "GDG Delhi",
    accent: "#1d4ed8",
    fg: "#ffffff",
    icon: "◎",
    logo: "/logos/gdg.jpg"
  },
  {
    period: "Jun 2025 — Jul 2025",
    role: "AI & ML Intern",
    org: "Edunet Foundation · Internship",
    location: "New Delhi, India · Remote",
    desc: [
      "Developed an end-to-end Employee Salary Classification and Prediction System at Edunet Foundation.",
      "Built and trained Linear Regression and Decision Tree models on a dataset of over 47,000 employee records.",
      "Applied data preprocessing techniques, including one-hot encoding and feature scaling, to enhance prediction accuracy.",
      "Gained hands-on experience in machine learning algorithms and data analysis in a dynamic startup environment."
    ],
    blurb: "Built an ML salary-prediction system on 47k+ records.",
    short: "Edunet",
    accent: "#15803d",
    fg: "#ffffff",
    icon: "◟",
    logo: "/logos/edunet.jpg"
  },
  {
    period: "Feb 2024 — Feb 2025",
    role: "Designer",
    org: "JSSATEN Photography and Films Club · Part-time",
    location: "Noida, India · Hybrid",
    desc: [
      "Increased the engagements on all social handles by +400% growth on event pages and 70% more tickets sold",
      "Built a reusable design system of templates for recurring events, reducing turnaround time for social creatives and ensuring visual consistency across all chapter communications.",
      "Created high-quality 3D models of candles for realistic product visualization, boosting customer engagement and purchase confidence"
    ],
    blurb: "Grew event engagement +400% with a reusable design system.",
    short: "Photo & Films Club",
    accent: "#7c3aed",
    fg: "#ffffff",
    icon: "P",
    logo: "/logos/jssaten-pfc.jpg"
  },
  {
    period: "Oct 2024 — Jan 2025",
    role: "Web Development Contributor",
    org: "Winter Of Blockchain · Part-time",
    location: "Remote",
    desc: [
      "Developed and integrated 10+ frontend enhancements and bug fixes for blockchain-focused open-source projects using React.js, JavaScript, HTML, CSS, and Git.",
      "Successfully collaborated with maintainers across distributed teams, contributing through GitHub Pull Requests, issue tracking, and peer-reviewed development workflows.",
      "Improved code quality by writing reusable, modular, and maintainable frontend components while following modern software engineering best practices."
    ],
    blurb: "Shipped 10+ frontend fixes for open-source blockchain projects.",
    short: "Winter of Blockchain",
    accent: "#334155",
    fg: "#ffffff",
    icon: "W",
    logo: "/logos/wob.jpg"
  },
  {
    period: "May 2024 — Aug 2024",
    role: "Web Developer",
    org: "GirlScript Summer of Code · Part-time",
    location: "Delhi, India · Remote",
    desc: [
      "Contributed 20+ pull requests across 5+ open-source repositories, developing new features, resolving bugs, and improving application performance using React.js, JavaScript, HTML5, CSS3, and Git.",
      "Collaborated with 15+ maintainers and contributors through GitHub Issues, Pull Requests, and code reviews, reducing issue resolution time and maintaining high code quality.",
      "Enhanced UI responsiveness, reusable components, and frontend architecture, improving maintainability while following Agile development practices and Git workflows."
    ],
    blurb: "20+ merged PRs across 5+ open-source repos.",
    short: "GirlScript SoC",
    accent: "#be123c",
    fg: "#ffffff",
    icon: "‹›",
    logo: "/logos/gssoc.jpg"
  },
  {
    period: "Jun 2024 — Jul 2024",
    role: "Web Dev Contributor",
    org: "Social (Formerly Script Foundation) · Part-time",
    location: "Delhi, India · Remote",
    desc: [
      "Delivered 15+ production-ready code contributions across multiple open-source repositories, implementing responsive UI components and fixing critical frontend issues using React.js and JavaScript.",
      "Collaborated with distributed development teams through GitHub, participating in issue triaging, pull requests, documentation, and peer code reviews across 10+ development tasks.",
      "Improved application usability by developing reusable components, optimizing frontend code structure, and ensuring cross-browser compatibility."
    ],
    blurb: "15+ frontend contributions across open-source repos.",
    short: "Social",
    accent: "#0f766e",
    fg: "#ffffff",
    icon: "◈",
    logo: "/logos/social.jpg"
  }
];

export const services = ["Product Design", "UX / UI Design", "User Research", "Design Systems", "Prototyping"];
export const tools = ["Figma", "Framer", "Spline", "Jitter / Lottie", "Webflow"];

/* ── SKILLS & SERVICES — my current stack ─────────────────── */

export type StackItem = { icon: string; name: string; desc: string };

export const stack: { label: string; items: StackItem[] }[] = [
  {
    label: "AI + Tools",
    items: [
      { icon: "claude", name: "Claude", desc: "Agentic engineering, design systems intelligence, research" },
      { icon: "claude", name: "Claude Design", desc: "Visual design direction, generative UI, design critique" },
      { icon: "openai", name: "ChatGPT", desc: "Ideation, content drafting, rapid problem framing" },
      { icon: "figma", name: "Figma", desc: "Design, prototyping, component architecture" },
      { icon: "figma", name: "Figma Make", desc: "Generative design system builds, AI-assisted prototyping" }
    ]
  },
  {
    label: "Design + Research",
    items: [
      { icon: "figma", name: "Figma / FigJam", desc: "Visual design, flows, collaborative mapping" },
      { icon: "notion", name: "Notion", desc: "Documentation, research repositories, case studies" },
      { icon: "miro", name: "Miro", desc: "Workshops, journey maps, ideation" },
      { icon: "perplexity", name: "Perplexity", desc: "Research synthesis, competitive analysis" },
      { icon: "claude", name: "Claude", desc: "Visual design direction, research analysis" }
    ]
  },
  {
    label: "Strategy + Systems",
    items: [
      { icon: "figma", name: "Design Systems", desc: "Tokens, components, documentation, single source of truth" },
      { icon: "css", name: "Design Tokens", desc: "Variables, theming, cross-platform consistency" },
      { icon: "storybook", name: "Component Libraries", desc: "Reusable UI, versioning, design-dev handoff" },
      { icon: "people", name: "Stakeholder Management", desc: "Alignment, buy-in, cross-functional communication" },
      { icon: "a11y", name: "Accessibility / WCAG", desc: "Inclusive design, AA/AAA compliance, ARIA, contrast" }
    ]
  }
];

/* Design skills — a flat list (no per-item blurb), its own block on /skills */
export const designSkills: string[] = [
  "User Research",
  "Design Systems",
  "Usability Testing",
  "Persona Hypothesis",
  "Interaction Design",
  "Journey Mapping",
  "User Interface Design",
  "Wireframing / Prototyping",
  "Responsive Web Design",
  "Visual Design",
  "Information Architecture",
  "Sitemapping",
  "Product Thinking"
];

export const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ajaysri8" },
  { label: "Behance", href: "https://behance.net/ajay_srivastava" },
  { label: "X / Twitter", href: "https://x.com/hazel_creates" },
  { label: "Instagram", href: "https://instagram.com/hazel_create8" }
];

/* ── ABOUT PAGE CONTENT ───────────────────────────────────── */

export const aboutIntro = {
  greeting: "Hi, I'm Ajay",
  paragraphs: [
    "I grew up in India and now spend most of my time turning fuzzy product ideas into clear, intentional interfaces. I started out making posters and event creatives, and these days I mostly live inside Figma, Framer, and the occasional Spline scene.",
    "When I'm not dreaming up product ideas, you can find me:"
  ],
  hobbies: [
    "Sketching and drawing whatever's stuck in my head",
    "Behind my camera ... photography & cinematography",
    "Cutting edits until the rhythm feels right",
    "Chasing mountain-valley treks, camera in hand",
    "On a skateboard",
    "Playing guitar",
    "Hunting for retro gadgets"
  ],

  
  closing: "Always happy to chat! I'm on the lookout for product design roles and good conversations :)"
};

export type Community = { name: string; icon: string; desc: string; img: string; logo?: string };

export const communities: Community[] = [
  {
    name: "JSSATEN Photography & Films Club",
    icon: "P",
    desc: "",
    img: "/me/community-jssaten-pfc.jpg",
    logo: "/logos/jssaten-pfc.jpg"
  },
  {
    name: "GDG (formerly GDSC) - New Delhi",
    icon: "G",
    desc: "",
    img: "/me/community-gdg-delhi.jpg",
    logo: "/logos/gdg.jpg"
  },
  {
    name: "Designare",
    icon: "D",
    desc: "",
    img: "/me/community-designare.jpg",
    logo: "/logos/designare.jpg"
  }
];

export type Fave = { title: string; note?: string; img: string };

// "A few of my favorite things" — one sliding strip per section.
// Covers live in /public/covers and are all cropped to the same ratio.
export const favorites: { label: string; items: Fave[]; square?: boolean }[] = [
  {
    label: "On Screen",
    items: [
      { title: "Across the Spider-Verse", note: "every frame a new art style", img: "/covers/spider-verse.jpg" },
      { title: "The Flash", note: "for the chem + physics nerd in me", img: "/covers/the-flash.jpg" },
      { title: "Haikyū!!", note: "storytelling that hits", img: "/covers/haikyu.jpg" },
      { title: "One Piece", note: "Zoro supremacy", img: "/covers/one-piece.jpg" }
    ]
  },
  {
    label: "Music",
    square: true,
    items: [
      { title: "Alec Benjamin", note: "a whole story in three minutes", img: "/covers/alec-benjamin.jpg" },
      { title: "Shawn Mendes", note: "on repeat, endlessly", img: "/covers/shawn-mendes.jpg" },
      { title: "Billie Eilish", note: "hit me hard and soft", img: "/covers/billie-eilish.jpg" },
      { title: "Metro Boomin", note: "beats on loop", img: "/covers/metro-boomin.jpg" }
    ]
  },
  {
    label: "Books",
    items: [
      { title: "Psycho-Cybernetics", note: "rewiring the self-image", img: "/covers/psycho-cybernetics.jpg" },
      { title: "The Creative Act", note: "making as a way of being", img: "/covers/creative-act.jpg" },
      { title: "Keep Going", note: "show up, keep creating", img: "/covers/keep-going.jpg" }
    ]
  }
];

/* "Things I do for fun" — fanned photo deck */
export type FunPhoto = { src: string; alt: string; w: number; h: number; main?: boolean };

export const funStack: FunPhoto[] = [
  // the main card; the rest fan out around it
  { src: "/me/redshot.jpg", alt: "Ajay, mirror selfie against a red wall", w: 1600, h: 1600, main: true },
  { src: "/me/polaroid.jpg", alt: "Polaroid", w: 1139, h: 1424 },
  { src: "/me/neon.jpg", alt: "Neon night", w: 718, h: 1280 },
  { src: "/me/anime.jpg", alt: "Out and about", w: 1030, h: 1280 },
  { src: "/me/community-selfie.jpg", alt: "With the crew", w: 1280, h: 960 },
  { src: "/me/conf.jpg", alt: "On stage", w: 1969, h: 2992 }
];

export const funBlurb =
  "I studied a little of everything before design found me ... sketchbooks, a camera, a skateboard, a guitar. Design, for me, isn't just screens; it's the same itch to make something feel intentional, whether that's a poster, an edit, or a product flow.";

/* "Journey so far" — quote card */
export type JourneyIcon = "idea" | "star" | "flame" | "search";
export type JourneyQuote = {
  // named line-icon (rendered as inline SVG in About.tsx)
  iconKey: JourneyIcon;
  alt: string;
  lead: string;
  emph: string;
  tail: string;
  // full-bleed illustration backing the quote card (text is baked into the art)
  bg: string;
};

// each tab swaps the quote + its backdrop
export const journeyQuotes: JourneyQuote[] = [
  {
    iconKey: "idea",
    alt: "Storytelling",
    lead: "Design is ",
    emph: "storytelling",
    tail: ", not just decoration.",
    bg: "/me/quotes/storytelling.webp"
  },
  {
    iconKey: "star",
    alt: "Learning from mistakes",
    lead: "I try to treat mistakes as part of ",
    emph: "learning",
    tail: ", not mistakes.",
    bg: "/me/quotes/mistakes.webp"
  },
  {
    iconKey: "flame",
    alt: "Typography emotional lifting",
    lead: "Typography does a lot of the ",
    emph: "emotional heavy lifting",
    tail: ".",
    bg: "/me/quotes/typography.webp"
  },
  {
    iconKey: "search",
    alt: "Asking better questions",
    lead: "The best solutions usually come from ",
    emph: "asking better questions",
    tail: ".",
    bg: "/me/quotes/questions.webp"
  }
];

/* ── VISITOR GALLERY (seeded, deterministic so SSR === client) ──────── */

// small deterministic PRNG
export function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const V_ADJ = ["VIOLET", "MORNING", "DEWY", "MULBERRY", "FLOWER", "LAVENDER", "LEMON", "TWILIGHT", "LOVELY", "PLUM", "VELVET", "ROSY", "SILKEN", "SCARLET", "FROSTED", "CHESTNUT", "SMALL", "DAPPLED", "FERN", "DROWSY", "MISTY", "ROSEWATER", "SALT", "SAFFRON", "CRIMSON", "AMBER", "SAGE", "CORAL", "INDIGO", "HAZEL", "MARIGOLD", "JADE"];
const V_NOUN = ["STORYTELLER", "GROVE", "TIDE", "PETAL", "CARTOGRAPHER", "NIGHTINGALE", "BOOKMARK", "FABLE", "THIMBLE", "ORCHID", "MOONCHILD", "STARGAZER", "LULLABY", "DRAFT", "DAYDREAMER", "LOCKET", "STARLING", "QUEEN", "CRESCENT", "HERON", "DRAGONFLY", "CANDLE", "RIDDLE", "MOTH", "WANDERER", "DREAMER", "RANGER", "COMET", "MUSE", "OWLET", "SPARROW", "PILGRIM"];
const V_COLORS = ["orange", "green", "pink", "teal", "pink", "orange", "green"];

export const VISITOR_COLORS: Record<string, { bg: string; fg: string }> = {
  teal: { bg: "#168b9d", fg: "#f3f1eb" },
  green: { bg: "#2a8f50", fg: "#f3f1eb" },
  pink: { bg: "#bf5a7a", fg: "#f3f1eb" },
  orange: { bg: "#cb7836", fg: "#f3f1eb" }
};

export type VisitorEntry = {
  name: string;
  color: string;
  no: string;
  issued: string;
  seed: number;
  signed: boolean;
};

export const seedVisitors: VisitorEntry[] = (() => {
  const rng = mulberry32(20260609);
  const pad = (n: number) => String(n).padStart(2, "0");
  const base = new Date(2026, 5, 9); // fixed date → deterministic
  return Array.from({ length: 39 }, (_, i) => {
    const name = `${V_ADJ[Math.floor(rng() * V_ADJ.length)]} ${V_NOUN[Math.floor(rng() * V_NOUN.length)]}`;
    const color = V_COLORS[Math.floor(rng() * V_COLORS.length)];
    const no = String(Math.floor(rng() * 10000)).padStart(4, "0");
    const d = new Date(base);
    d.setDate(d.getDate() - Math.floor(i / 4) - Math.floor(rng() * 2));
    const issued = `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${String(d.getFullYear()).slice(2)}`;
    const seed = Math.floor(rng() * 1e9);
    const signed = rng() > 0.2;
    return { name, color, no, issued, seed, signed };
  });
})();

export const guestCount = 1247 + seedVisitors.length;


// anchor for a role on the Experience page, e.g. "shyphan-ai-solutions"
export const expSlug = (org: string) => org.split(" · ")[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
