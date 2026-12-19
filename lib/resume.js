// Everything the page and the bot know about Jai lives in this file.
// Edit it when the resume changes. Keep phone, email and address out of it.

export const profile = {
  name: "Jai Bararia",
  title: "Web Developer for front-end, API integrations and automation",
  linkedin: "https://www.linkedin.com/in/jai-bararia-a37124165",
  github: "https://github.com/jaibararia",
  resumeFile: "/Jai_Bararia_Resume.pdf",
};

// Each line has an id so an answer can highlight the exact lines it came from.
export const resume = [
  {
    id: "about",
    heading: "About",
    lines: [
      { id: "years", text: "7+ years of experience building and maintaining production websites with React.js, Next.js, GatsbyJS and TypeScript." },
      { id: "location", text: "Based in Rajasthan, India. Open to remote work or relocation." },
    ],
  },
  {
    id: "highlights",
    heading: "Career highlights",
    lines: [
      { id: "hl-schema", text: "Set up schema markup (JSON-LD) on safe2choose.org with the SEO team, cutting schema errors by about 70%." },
      { id: "hl-fresh", text: "Managed Freshdesk and Freshchat from 2021: built 15–20 ticket rules, 10 advanced automations and chatbot flows." },
      { id: "hl-tickets", text: "Cut agents' manual ticket work by about 80% (around 7 hours a week) by turning bot chats into tickets via the Freshworks API." },
      { id: "hl-merge", text: "Conducted the technical review of the BotsCrew–Freshworks merge; the team's Freshworks subject-matter expert." },
    ],
  },
  {
    id: "skills",
    heading: "Skills",
    lines: [
      { id: "sk-react", text: "React.js, Next.js, TypeScript, JavaScript" },
      { id: "sk-gatsby", text: "GatsbyJS, GraphQL, WordPress, Jekyll" },
      { id: "sk-css", text: "HTML5, CSS3, SASS, Tailwind, Bootstrap" },
      { id: "sk-seo", text: "Technical SEO and JSON-LD schema" },
      { id: "sk-bots", text: "Support automation and chatbots" },
      { id: "sk-api", text: "API integration (Freshworks)" },
      { id: "sk-power", text: "Microsoft Power Apps and Power Automate" },
      { id: "sk-ai", text: "AI-assisted development" },
      { id: "sk-docs", text: "Documentation and team training" },
    ],
  },
  {
    id: "wfd-now",
    heading: "Full Stack Web Developer (Front-end Focus)",
    meta: "Women First Digital, remote (US-based), January 2025 to present",
    lines: [
      { id: "now-react", text: "Builds front-end features and reusable React components for safe2choose.org from stakeholder requirements; maintains the chat widget." },
      { id: "now-schema", text: "Set up schema markup with the SEO team. A React component adds JSON-LD to each page, with data pulled from the WordPress CMS through GraphQL; tested in Schema Validator, Ahrefs and Semrush." },
      { id: "now-merge", text: "Conducted the technical review of the BotsCrew–Freshworks merge, covering API mapping and integration, and shared Freshworks knowledge with the merge team." },
      { id: "now-train", text: "Trained team members on Freshworks and wrote documentation for the team." },
      { id: "now-ai", text: "Uses GitHub Copilot securely: compares suggested fixes, applies only what fits, and tests locally, then on development, then in production." },
    ],
  },
  {
    id: "wfd-then",
    heading: "Web Developer",
    meta: "Women First Digital, remote (US-based), August 2020 to December 2024",
    lines: [
      { id: "then-perf", text: "Improved page speed and site health scores through performance optimisation across key pages." },
      { id: "then-seo", text: "Improved technical SEO and semantic markup, and fixed cross-browser issues before launch." },
      { id: "then-fresh", text: "From 2021, managed Freshdesk and Freshchat: fixed existing automations and resolved bot errors in live chats." },
      { id: "then-rules", text: "Built 15–20 ticket rules and 10 advanced automations that create tickets for unassigned chats or resolve them." },
      { id: "then-flows", text: "Mapped chatbot flows in Figma and Whimsical, then tested each change in a separate flow before publishing." },
      { id: "then-bot", text: "The support bot asks why each user is reaching out, resolves most questions itself and sends only users who need a counselor to an agent; each chat becomes a filled-in ticket via the API." },
    ],
  },
  {
    id: "lamppost",
    heading: "UI Developer",
    meta: "Lamppost Media, Bengaluru, India, June 2019 to April 2020",
    lines: [
      { id: "lp-ui", text: "Converted UI/UX designs and wireframes into responsive, reusable HTML, CSS and JavaScript components." },
      { id: "lp-hand", text: "Wrote all code by hand and loaded third-party libraries through CDNs." },
      { id: "lp-moodle", text: "Supported a Moodle platform for an international client and fixed cross-browser layout issues, using Git." },
    ],
  },
  {
    id: "intern",
    heading: "Web Development Intern",
    meta: "Lamppost Media, Bengaluru, India, December 2018 to May 2019",
    lines: [{ id: "in-1", text: "Assisted senior developers with front-end maintenance and cross-browser fixes." }],
  },
  {
    id: "education",
    heading: "Education and certification",
    lines: [
      { id: "edu", text: "B.Tech. in Computer Science, Poornima University, Jaipur; graduated May 2019." },
      { id: "cert", text: "AI Tools Certificates (Coursiv, Sep 2025): ChatGPT, Claude, DeepSeek, Stable Diffusion." },
    ],
  },
  {
    id: "tools",
    heading: "Tools",
    lines: [
      { id: "t-dev", text: "VS Code with GitHub Copilot, Git and GitHub" },
      { id: "t-ai", text: "ChatGPT, Claude, DeepSeek" },
      { id: "t-seo", text: "Schema Validator, Ahrefs, Semrush" },
      { id: "t-other", text: "Freshdesk, Freshchat bot builder, Figma, Whimsical, WordPress, Moodle, Power Apps, Power Automate" },
    ],
  },
  {
    id: "languages",
    heading: "Languages",
    lines: [{ id: "lang", text: "English (fluent), Hindi (native), Japanese (basic, conversational)" }],
  },
];

export const resumeText = resume
  .map((s) => [s.heading, s.meta, ...s.lines.map((l) => `- ${l.text}`)].filter(Boolean).join("\n"))
  .join("\n\n");
