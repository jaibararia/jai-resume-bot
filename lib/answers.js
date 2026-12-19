// Built-in answers: used when no Gemini key is set, or when Gemini is unavailable.
import { resumeText } from "./resume.js";

const SOFT = "That isn't on the resume. The best way to find out is to message Jai on LinkedIn, using the button at the top.";

// Higher weight wins when a question touches several topics.
const topics = [
  { words: ["salary", "ctc", "lpa", "package", "compensation", "pay", "notice", "notice period", "joining", "can join", "join us", "time zone", "time zones", "timezone", "timezones", "visa", "age", "married", "why leave", "leaving", "available", "availability", "immediately", "start date", "when can", "weakness", "weaknesses", "expectation", "expectations"], weight: 5, sources: [], text: SOFT },
  { words: ["why should", "why hire", "good fit", "right fit", "right candidate", "good candidate", "stand out", "stands out", "unique", "suitable"], weight: 6, sources: ["years", "hl-tickets", "hl-schema", "now-train"], text: "Jai combines front-end development with support automation:\n• 7+ years building and maintaining production websites with React.js, Next.js, GatsbyJS and TypeScript\n• Automation that cut agents' manual ticket work by about 80%, around 7 hours a week\n• Schema markup work that cut schema errors by about 70%\n• Experience training colleagues and writing documentation" },
  { words: ["contact", "email", "phone", "mobile", "reach", "call", "hire", "interview", "linkedin", "github", "connect", "get in touch"], weight: 4, sources: [], text: "The best way to reach Jai is LinkedIn, using the button at the top of this page. You can also download the resume there." },
  { words: ["freshworks", "freshdesk", "freshchat", "chatbot", "chatbots", "bot", "bots", "automation", "automations", "ticket", "tickets", "support"], weight: 3, sources: ["hl-fresh", "hl-tickets", "then-rules", "then-bot"], text: "Jai has managed Women First Digital's Freshdesk and Freshchat setup since 2021, building 15–20 ticket rules, 10 advanced automations and the chatbot flows. Turning bot chats into tickets through the Freshworks API cut agents' manual ticket work by about 80%, around 7 hours a week." },
  { words: ["botscrew", "merge", "migration"], weight: 4, sources: ["hl-merge", "now-merge"], text: "Jai conducted the technical review of the BotsCrew–Freshworks merge. It covered API mapping and integration, and Jai shared Freshworks knowledge with the merge team." },
  { words: ["api", "apis", "integration", "integrations", "integrate", "rest"], weight: 3, sources: ["sk-api", "hl-tickets", "now-merge", "now-schema"], text: "Jai's API work is mainly with Freshworks: turning bot chats into filled-in tickets, and reviewing API mapping for the BotsCrew–Freshworks merge. On the website side, Jai pulls WordPress data through GraphQL." },
  { words: ["power apps", "powerapps", "power automate", "power platform", "low code"], weight: 4, sources: ["sk-power"], text: "Microsoft Power Apps and Power Automate are both listed in Jai's skills. The resume doesn't describe the individual projects, so ask Jai on LinkedIn for examples." },
  { words: ["seo", "schema", "json ld", "structured data", "semrush", "ahrefs"], weight: 3, sources: ["hl-schema", "now-schema", "then-seo"], text: "Jai set up JSON-LD schema markup on safe2choose.org with the SEO team, cutting schema errors by about 70%. A React component adds the markup to each page using WordPress data fetched through GraphQL." },
  { words: ["performance", "page speed", "speed", "optimisation", "optimization", "cross browser"], weight: 3, sources: ["then-perf", "then-seo"], text: "At Women First Digital, Jai improved page speed and site health scores across key pages and fixed cross-browser issues before launch." },
  { words: ["react", "reactjs", "next", "nextjs", "typescript", "javascript", "js", "gatsby", "gatsbyjs", "frontend", "front end", "component", "components", "graphql"], weight: 2.5, sources: ["sk-react", "sk-gatsby", "now-react", "now-schema"], text: "Front-end work is Jai's main focus. The core skills are React.js, Next.js, GatsbyJS, TypeScript and JavaScript. At Women First Digital, Jai builds features and reusable React components for safe2choose.org and maintains its chat widget." },
  { words: ["programming", "programming languages", "coding", "code"], weight: 3.5, sources: ["sk-react", "sk-gatsby", "sk-css"], text: "Jai codes in JavaScript and TypeScript, with React.js, Next.js and GatsbyJS, plus GraphQL, HTML5, CSS3 and SASS." },
  { words: ["full stack", "fullstack"], weight: 4.5, sources: ["now-react", "sk-react", "sk-api"], text: "Jai's title is Full Stack Web Developer (Front-end Focus). Day to day, the work is front-end development with React, plus Freshworks API integration and support automation." },
  { words: ["widget", "chat widget"], weight: 4, sources: ["now-react"], text: "Jai maintains the chat widget on safe2choose.org, alongside building front-end features and reusable React components for the site." },
  { words: ["graphql"], weight: 4, sources: ["sk-gatsby", "now-schema"], text: "Yes. On safe2choose.org, a React component uses GraphQL to pull data from the WordPress CMS and add JSON-LD markup to each page." },
  { words: ["test", "tests", "testing", "tested", "qa", "quality"], weight: 3.5, sources: ["now-ai", "then-flows", "now-schema"], text: "Jai tests changes locally, then on development, then in production. Chatbot changes are tested in a separate flow before publishing, and schema markup was checked in Schema Validator, Ahrefs and Semrush. No automated testing framework is listed on the resume." },
  { words: ["cv", "pdf", "download", "the resume", "a resume", "resume copy"], weight: 2.4, sources: [], text: "Use the Download resume button at the top of this page to get the PDF." },
  { words: ["css", "html", "sass", "tailwind", "bootstrap", "responsive", "ui", "design", "figma"], weight: 2.5, sources: ["sk-css", "lp-ui", "then-flows"], text: "Jai works with HTML5, CSS3, SASS, Tailwind and Bootstrap. At Lamppost Media, Jai turned UI/UX designs and wireframes into responsive, reusable components, and has used Figma to map chatbot flows." },
  { words: ["wordpress", "cms", "jekyll"], weight: 3, sources: ["sk-gatsby", "now-schema"], text: "WordPress and Jekyll are both in Jai's skills. On safe2choose.org, WordPress is the CMS and its data reaches the site's React components through GraphQL." },
  { words: ["moodle", "lms"], weight: 4, sources: ["lp-moodle", "t-other"], text: "Jai supported a Moodle platform for an international client while at Lamppost Media, and Moodle is listed among Jai's tools." },
  { words: ["git", "version control", "vs code"], weight: 3, sources: ["t-dev", "lp-moodle"], text: "Jai uses Git and GitHub, with VS Code and GitHub Copilot as the main editor setup." },
  { words: ["ai", "copilot", "chatgpt", "claude", "deepseek", "artificial intelligence"], weight: 3, sources: ["now-ai", "sk-ai", "t-ai", "cert"], text: "Jai uses GitHub Copilot with care: comparing suggested fixes, applying only what fits, then testing locally, on development and in production. Jai also holds AI Tools certificates from Coursiv (September 2025)." },
  { words: ["certificate", "certificates", "certification", "certifications", "certified", "course", "courses"], weight: 4, sources: ["cert"], text: "Jai holds AI Tools Certificates from Coursiv (September 2025) covering ChatGPT, Claude, DeepSeek and Stable Diffusion." },
  { words: ["education", "degree", "college", "university", "study", "studied", "graduate", "graduated", "qualification", "btech", "b tech"], weight: 4, sources: ["edu"], text: "Jai has a B.Tech. in Computer Science from Poornima University, Jaipur, and graduated in May 2019." },
  { words: ["english", "hindi", "japanese", "speak", "spoken", "fluent", "languages"], weight: 3, sources: ["lang"], text: "Jai speaks fluent English, native Hindi and basic conversational Japanese." },
  { words: ["remote", "relocate", "relocation", "location", "located", "based", "live", "lives", "country", "city", "hybrid", "onsite", "on site"], weight: 3.5, sources: ["location", "now-react", "then-perf"], text: "Jai is based in Rajasthan, India, has worked remotely for US-based Women First Digital since August 2020, and is open to remote work or relocation." },
  { words: ["train", "trained", "training", "mentor", "documentation", "lead", "leadership", "team"], weight: 2.5, sources: ["now-train", "sk-docs", "hl-merge"], text: "Jai trained Women First Digital team members on Freshworks, wrote the team's documentation and is its Freshworks subject-matter expert." },
  { words: ["achievement", "achievements", "accomplishment", "accomplishments", "highlight", "highlights", "impact", "results", "proud", "strength", "strengths", "biggest"], weight: 3, sources: ["hl-schema", "hl-tickets", "hl-merge"], text: "Three results stand out:\n• Cut agents' manual ticket work by about 80%, around 7 hours a week\n• Cut schema errors on safe2choose.org by about 70%\n• Conducted the technical review of the BotsCrew–Freshworks merge" },
  { words: ["project", "projects", "portfolio", "safe2choose"], weight: 2.5, sources: ["now-schema", "then-bot"], text: "The resume describes two main projects:\n• Schema markup for safe2choose.org: a React component that adds JSON-LD to each page\n• Support automation: a bot that resolves most questions itself and turns each chat into a filled-in ticket" },
  { words: ["lamppost", "intern", "internship", "first job", "before", "previous", "previously"], weight: 4, sources: ["lp-ui", "lp-moodle", "in-1"], text: "Jai started at Lamppost Media in Bengaluru as a web development intern (December 2018 to May 2019), then worked there as a UI Developer until April 2020, building responsive components from designs." },
  { words: ["current", "currently", "now", "women first digital", "wfd", "present", "present role"], weight: 2.8, sources: ["now-react", "now-schema", "now-train"], text: "Jai has worked at Women First Digital since August 2020, as Full Stack Web Developer (Front-end Focus) since January 2025. The work covers front-end features for safe2choose.org and the organisation's Freshworks support platform." },
  { words: ["experience", "years", "career", "work history", "worked", "companies", "company", "jobs", "job", "role", "roles", "background"], weight: 1.5, sources: ["years", "now-react", "then-perf", "lp-ui"], text: "Jai has 7+ years of experience:\n• Women First Digital, August 2020 to present\n• Lamppost Media, December 2018 to April 2020, including an internship" },
  { words: ["skill", "skills", "tech stack", "stack", "technologies", "technology", "tools", "tool", "frameworks"], weight: 2, sources: ["sk-react", "sk-gatsby", "sk-css", "sk-api", "sk-power"], text: "Jai's main skills:\n• React.js, Next.js, TypeScript and JavaScript\n• GatsbyJS, GraphQL and WordPress\n• HTML5, CSS3, SASS, Tailwind and Bootstrap\n• Freshworks API integration and support automation\n• Power Apps and Power Automate" },
  { words: ["who", "about", "summary", "introduce", "overview", "yourself", "profile", "tell me"], weight: 1, sources: ["years", "hl-schema", "hl-tickets"], text: "Jai is a web developer with 7+ years of experience, focused on the front end with React.js, Next.js, GatsbyJS and TypeScript. Jai also runs the Freshworks support platform at Women First Digital, where automation cut manual ticket work by about 80%." },
  { words: ["hi", "hello", "hey", "namaste", "good morning", "good afternoon"], weight: 0.5, sources: [], text: "Hello! Ask me about Jai's skills, work history, projects or education." },
  { words: ["thanks", "thank you", "bye", "great", "ok", "okay"], weight: 0.4, sources: [], text: "You're welcome. To talk to Jai directly, use the LinkedIn button at the top." },
];

// Technologies recruiters often ask about. If one isn't on the resume, say so plainly.
const otherTech = {
  angular: "Angular", vue: "Vue", svelte: "Svelte", node: "Node.js", nodejs: "Node.js", express: "Express",
  python: "Python", django: "Django", java: "Java", php: "PHP", laravel: "Laravel", ruby: "Ruby", golang: "Go",
  rust: "Rust", kotlin: "Kotlin", swift: "Swift", flutter: "Flutter", "react native": "React Native",
  redux: "Redux", "material ui": "Material UI", mui: "Material UI", storybook: "Storybook", jest: "Jest",
  cypress: "Cypress", docker: "Docker", kubernetes: "Kubernetes", aws: "AWS", azure: "Azure", gcp: "Google Cloud",
  mongodb: "MongoDB", mysql: "MySQL", sql: "SQL", postgres: "PostgreSQL", firebase: "Firebase", shopify: "Shopify",
  drupal: "Drupal", salesforce: "Salesforce", zendesk: "Zendesk", backend: "back-end development", "back end": "back-end development",
};

const normalise = (s) =>
  ` ${s.toLowerCase().replace(/next\.js/g, "nextjs").replace(/node\.js/g, "nodejs").replace(/react\.js/g, "react").replace(/[^a-z0-9+#]+/g, " ").trim()} `;

const has = (q, w) => q.includes(` ${w} `);

function best(question) {
  const q = normalise(question);
  let top = null;
  let topScore = 0;
  for (const t of topics) {
    const hits = t.words.filter((w) => has(q, w)).length;
    const score = hits ? t.weight + (hits - 1) * 0.6 : 0;
    if (score > topScore) [top, topScore] = [t, score];
  }
  return top;
}

export function builtInAnswer(question) {
  const q = normalise(question);
  const missing = [...new Set(Object.keys(otherTech).filter((k) => has(q, k)).map((k) => otherTech[k]))]
    .filter((name) => !resumeText.includes(name) || name === "Java");
  const topic = best(question);

  if (missing.length) {
    const list = missing.join(" and ");
    const verb = missing.length > 1 ? "aren't" : "isn't";
    return {
      reply: `${list.charAt(0).toUpperCase() + list.slice(1)} ${verb} listed on Jai's resume. The main stack is React.js, Next.js, GatsbyJS, TypeScript and JavaScript.`,
      sources: ["sk-react", "sk-gatsby"],
    };
  }
  if (topic) return { reply: topic.text, sources: topic.sources };
  return {
    reply: "I couldn't find that on the resume. Try asking about React, Freshworks automation, SEO, work history, education or location, or message Jai on LinkedIn.",
    sources: [],
  };
}
