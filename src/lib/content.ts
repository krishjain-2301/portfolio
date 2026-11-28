// ============================================================================
//  SITE CONTENT  —  edit everything here, nothing else needed.
//  Values below are sensible defaults seeded from your old site.
//  Replace any that are out of date. Search for  "EDIT"  for the ones most
//  likely to need your attention.
// ============================================================================

export const profile = {
  name: "Krish Jain",
  firstName: "Krish",
  lastName: "Jain",
  // One short, confident line. Shown huge under your name.
  headline: "Offensive security at the frontier of AI safety.",
  // 2–3 sentence intro. Speak plainly, like a senior researcher.
  intro:
    "I'm a cybersecurity student and AI red teamer. I build tooling that stress-tests large language models, hunt for vulnerabilities in web and AI systems, and compete in CTFs. My work sits where offensive security meets the emerging discipline of AI safety.",
  role: "AI Red Teamer & Security Researcher",
  location: "Hyderabad, India",
  email: "jainkrish232006@gmail.com",
  available: true,
  availabilityLabel: "Open to internships & research roles",
  resumeUrl: "/KRISH_JAIN_RESUME.pdf",
  socials: {
    github: "https://github.com/krishjain-2301",
    linkedin: "https://www.linkedin.com/in/kriishjaiin/",
    twitter: "https://x.com/krishvain",
  },
};

// Small stat tiles shown near the top. Keep to 3–4. (EDIT the numbers.)
export const stats: { value: string; label: string }[] = [
  { value: "Top 8%", label: "Global rank · TryHackMe" },
  { value: "3×", label: "CTF podium finishes" },
  { value: "3", label: "Security tools shipped" },
  { value: "2", label: "Internships · Deloitte & IIT-M" },
];

export const about = {
  // A slightly longer narrative for the About section.
  paragraphs: [
    "I study Computer Science with a cybersecurity specialization at VIT Chennai. Most of my time goes into AI red teaming — probing LLM applications for prompt injection, jailbreaks, data leakage, and agent misuse, then turning those findings into reusable, automated test suites.",
    "I care about building, not just breaking. The tools I ship are meant to make AI systems measurably safer: reproducible attack pipelines, automated scoring, and CI gates that catch regressions before they reach production.",
    "Outside of AI, I compete in CTFs, hunt bugs through bug bounty — with reported vulnerabilities later fixed by the companies — and sharpen my hands-on skills on TryHackMe, where I currently sit in the global top 8%.",
  ],
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  year?: string;
  stack: string[];
  highlights: string[];
  link?: string; // live demo / site
  repo?: string; // source
  featured?: boolean;
  // Optional preview image (drop a file in /public and point here, e.g.
  // "/projects/ayzo.png"). If omitted, a generated abstract preview is shown.
  image?: string;
};

export const projects: Project[] = [
  {
    title: "AYZO",
    tagline: "Autonomous AI red-teaming platform",
    description:
      "A local-first framework that automates security testing of LLM applications with attack pipelines aligned to the OWASP LLM Top 10.",
    year: "2025",
    stack: ["Python", "FastAPI", "Next.js", "SQLite", "Ollama"],
    highlights: [
      "Jailbreak, prompt-injection, data-leakage, and agent-misuse pipelines",
      "Multi-turn adversarial testing with mutation-based prompt generation",
      "LLM-as-a-Judge evaluation for automated, repeatable scoring",
    ],
    repo: "https://github.com/krishjain-2301/Ayzo",
    featured: true,
    image: "/projects/ayzo.png",
  },
  {
    title: "Revish",
    tagline: "Quantitative LLM red-teaming platform",
    description:
      "A local LLM security platform built to measure, not just find, model weaknesses — with deterministic attack mutations and benchmarked attack-success rates across models.",
    year: "2025",
    stack: ["Python", "FastAPI", "Next.js", "Ollama", "Promptfoo"],
    highlights: [
      "7 deterministic attack-mutation strategies, plus RAG injection, multi-turn, and agent tool-abuse testing",
      "Benchmarked 3 local LLMs across 105 adversarial trials by attack-success rate",
      "Promptfoo regression testing wired into CI as a security gate",
    ],
    repo: "https://github.com/krishjain-2301/revish",
    featured: true,
    image: "/projects/revish.png",
  },
  {
    title: "Optiv",
    tagline: "Offline PII detection & redaction platform",
    description:
      "An offline, fail-closed pipeline that detects and redacts sensitive data from documents and images before anything reaches an LLM — privacy by default.",
    year: "2025",
    stack: ["Python", "FastAPI", "React", "OCR", "Presidio"],
    highlights: [
      "Fail-closed redaction across PDF, DOCX, PPTX, XLSX & images via OCR, rule-based detection, NER and contextual analysis",
      "Stable tokenization, leak-gate validation, audit logging and exposure scoring",
      "Encrypted token storage behind a local FastAPI server with a React scanning dashboard",
    ],
    repo: "https://github.com/krishjain-2301/optiv",
    featured: true,
    image: "/projects/optiv.png",
  },
];

export type SkillGroup = { category: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    category: "AI & LLM Security",
    items: [
      "Prompt Injection",
      "Jailbreak Testing",
      "Adversarial Testing",
      "LLM Red Teaming",
      "Agent Misuse",
      "Sensitive Data Disclosure",
      "RAG Poisoning",
      "Model DoS",
    ],
  },
  {
    category: "Frameworks",
    items: [
      "OWASP LLM Top 10",
      "OWASP Web Top 10",
      "OWASP API Security Top 10",
      "Secure SDLC",
      "Threat Modeling",
    ],
  },
  {
    category: "Web & App Security",
    items: [
      "VAPT",
      "API Security",
      "XSS",
      "SQL Injection",
      "SSRF",
      "Auth Bypass",
      "Business Logic Flaws",
      "Recon & Enumeration",
    ],
  },
  {
    category: "AI Security Tooling",
    items: ["Promptfoo", "Garak", "PyRIT", "Ollama", "LLM-as-Judge"],
  },
  {
    category: "Industry Tools",
    items: [
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "SQLMap",
      "Dalfox",
      "Subfinder",
      "httpx",
      "Kali Linux",
    ],
  },
  {
    category: "Languages",
    items: ["Python", "C++", "Java", "JavaScript", "SQL", "Bash"],
  },
  {
    category: "Development",
    items: ["FastAPI", "Next.js", "React", "Flask", "Node.js", "SQLite", "Git"],
  },
  {
    category: "Governance",
    items: ["ISO/IEC 27001:2022", "GRC", "Secure Coding"],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  location?: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Research Intern",
    org: "CYSTAR, IIT Madras",
    location: "Chennai",
    period: "Dec 2026 – Feb 2027",
    points: [
      "Selected for a 3-month research internship at CYSTAR — IIT Madras's Centre for Cybersecurity, Trust & Reliability.",
      "Contributing to applied security research alongside the lab's researchers.",
      "Deepening work at the intersection of AI systems and offensive security.",
    ],
  },
  {
    role: "Cyber Security Intern",
    org: "Deloitte",
    location: "Hyderabad",
    period: "May 2026 – Jun 2026",
    points: [
      "Supported GRC activities — preparing client-priority-based questionnaires and coordinating cybersecurity information collection.",
      "Gained exposure to ISO/IEC 27001:2022 and AI red-teaming methodologies within Deloitte's Technology & Transformation – Cyber function.",
    ],
  },
];

export const education = {
  degree: "B.Tech, Computer Science (Cyber Security)",
  school: "Vellore Institute of Technology (VIT), Chennai",
  period: "Jul 2024 – Jun 2028",
  detail: "",
};

export type Award = { title: string; event: string; note?: string; year?: string };

export const awards: Award[] = [
  { title: "Winner", event: "AI Heist CTF", note: "Team competition" },
  { title: "Winner", event: "Black Box CTF", note: "Team competition" },
  { title: "Finalist", event: "CryptNite CTF", note: "National level" },
];

export type Certification = { name: string; issuer: string; year: string };

export const certifications: Certification[] = [
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google", year: "2024" },
  { name: "Software Engineering Simulation", issuer: "J.P. Morgan — Forage", year: "2025" },
  { name: "Prompt to Prototype", issuer: "Google Startup School", year: "2025" },
];

// Section index shown in the nav. Order = page order.
export const sections = [
  { id: "about", num: "01", label: "About" },
  { id: "work", num: "02", label: "Work" },
  { id: "activity", num: "03", label: "GitHub" },
  { id: "expertise", num: "04", label: "Expertise" },
  { id: "experience", num: "05", label: "Experience" },
  { id: "recognition", num: "06", label: "Recognition" },
  { id: "contact", num: "07", label: "Contact" },
] as const;

// GitHub username used for the live contribution graph.
export const githubUsername = "krishjain-2301";
