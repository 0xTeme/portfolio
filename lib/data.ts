export type ProjectCategory = 'security' | 'web' | 'systems';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  status: 'Live' | 'In Progress' | 'Open-Source PR' | 'Source';
  summary: string;
  details?: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  hasDiagram?: boolean;
}

export const PROFILE = {
  name: 'Temesgen Melaku',
  handle: '0xTeme',
  role: 'Cybersecurity Student & Systems Builder',
  location: 'Bahir Dar, ET',
  environment: 'NixOS / Niri',
  status: 'Available for Security & Engineering Roles',
  bio: 'Fourth-year Cybersecurity undergraduate at Bahir Dar University. I build practical security tooling, Linux workflows, and interactive web software—preferring systems I can inspect down to the architecture.',
  email: 'temezgens@gmail.com', // Swap with your new pro Gmail when ready
  github: 'https://github.com/0xTeme',
  org: 'https://github.com/Code-Geez',
  orgLabel: 'Code-Geez',
  telegram: 'https://t.me/xTylenol',
  telegramHandle: '@xTylenol',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ouroboros',
    index: '01',
    title: 'Ouroboros',
    category: 'web',
    status: 'Live',
    summary:
      'Endless 3D circular museum curating Ethiopian and classical artworks. Features custom PBR halls, a kinetic masonry Salon Wall with zero-database shareable links, procedural deckled parchment scrolls, brushstroke zoom, and generative room acoustics.',
    stack: ['React', 'Three.js', 'WebGL', 'Tailwind CSS', 'Web Audio API'],
    repoUrl: 'https://github.com/0xTeme/ouroboros',
    liveUrl: 'https://royal-gallery.vercel.app', // Verify exact Vercel subdomain
  },
  {
    id: 'threat-graph',
    index: '02',
    title: 'AI-Assisted Threat Investigation Platform',
    category: 'security',
    status: 'In Progress',
    summary:
      'Final-year BSc Cybersecurity capstone (3-person team). Combines multi-source security event correlation, entity graph analysis, and AI-assisted alert explanations to help analysts trace lateral movement and attack paths faster.',
    details: 'Accepted university proposal — active design & implementation phase.',
    stack: ['Event Correlation', 'Graph Analysis', 'SIEM', 'Python', 'LLM Triage'],
    hasDiagram: true,
  },
  {
    id: 'flowsint',
    index: '03',
    title: 'Flowsint: Custom-Type Enrichment',
    category: 'security',
    status: 'Open-Source PR',
    summary:
      'Contributed custom entity type enrichment support to the open-source Flowsint reconnaissance platform during my INSA internship, extending how analysts chain automated OSINT enrichers.',
    details: 'Branch: feat/custom-type-enrichment (PR #219)',
    stack: ['OSINT', 'Python', 'Recon', 'Open Source'],
    repoUrl: 'https://github.com/0xTeme/flowsint',
  },
  {
    id: 'soc-dashboard',
    index: '04',
    title: 'SOC Operations Dashboard',
    category: 'security',
    status: 'Source',
    summary:
      'Security Operations Center interface built under Code Geez to visualize threat telemetry, alert severity queues, and network activity for rapid incident triage.',
    stack: ['SOC', 'Telemetry UI', 'Python', 'Web'],
    repoUrl: 'https://github.com/Code-Geez/SOC-Dashboard',
  },
  {
    id: 'yeneta',
    index: '05',
    title: 'Yeneta',
    category: 'web',
    status: 'Live',
    summary:
      'AI-assisted learning web platform prototyped during an overnight hackathon and expanded with Google OAuth authentication flows and user session handling.',
    stack: ['Web App', 'Google OAuth', 'TypeScript', 'Vercel'],
    repoUrl: 'https://github.com/0xTeme/yeneta',
    liveUrl: 'https://yeneta-ai.vercel.app',
  },
  {
    id: 'secure-vault',
    index: '06',
    title: 'Secure Password Vault',
    category: 'security',
    status: 'Source',
    summary:
      'Local credential vault engineered in C with explicit memory handling and cryptographic storage principles, paired with a lightweight local web interface.',
    stack: ['C', 'Cryptography', 'Local Security'],
    repoUrl: 'https://github.com/fmet1202/Secure-Password-Vault',
  },
  {
    id: 'dots',
    index: '07',
    title: 'Declarative NixOS Environment',
    category: 'systems',
    status: 'Source',
    summary:
      'Reproducible daily-driver Linux desktop built with Nix flakes and Home Manager—configured around a minimalist scrollable-tiling Wayland workflow.',
    stack: ['NixOS', 'Nix Flakes', 'Home Manager', 'Niri', 'nixvim', 'Foot'],
    repoUrl: 'https://github.com/0xTeme/dots',
  },
];

export const EXPERIENCE = [
  {
    period: '2026',
    title: 'Cybersecurity Intern',
    org: 'Information Network Security Administration (INSA) — Addis Ababa',
    note: 'Selected among top university applicants. Worked on security testing, open-source reconnaissance enrichment (Flowsint), and internal tooling.',
  },
  {
    period: '2025 — 2026',
    title: 'Cyber Talent Summer Camp',
    org: 'INSA Cyber Talent Program',
    note: 'Passed the national cybersecurity challenge and intensive hands-on technical track.',
  },
  {
    period: '2023 — Present',
    title: 'BSc in Cybersecurity (4th Year)',
    org: 'Bahir Dar University',
    note: 'Focus on defensive/offensive security fundamentals, networking, cryptography, and graph-based threat investigation.',
  },
  {
    period: 'High School',
    title: 'Computing Foundation',
    org: 'Bahir Dar STEM Incubation Center',
    note: 'Early hands-on exposure to programming, Linux, and systems problem-solving.',
  },
];

export const CAPABILITIES = [
  {
    group: 'Security',
    items: [
      'Web Application Security',
      'Vulnerability Assessment',
      'Threat Detection & SIEM',
      'Network Analysis (Wireshark)',
      'Burp Suite & OWASP',
      'OSINT & Recon Tooling',
    ],
  },
  {
    group: 'Systems & Linux',
    items: [
      'NixOS & Declarative Flakes',
      'Linux Administration',
      'Shell Scripting (Bash / Zsh)',
      'Docker & Compose',
      'Networking & TCP/IP',
      'Git & Reproducible Workflows',
    ],
  },
  {
    group: 'Engineering',
    items: [
      'Python & FastAPI',
      'TypeScript / React / Next.js',
      'C / C++ & OpenGL Basics',
      'Three.js / WebGL Interfaces',
      'OAuth & API Integration',
      'Tailwind CSS',
    ],
  },
];

export interface CredentialItem {
  title: string;
  issuer: string;
  meta: string;
  url?: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Certified in Cybersecurity (CC) — Course",
    issuer: "Codecademy · ISC2 Prep",
    meta: "ID: 14166ac5",
    url: "https://www.codecademy.com/profiles/0xTeme/certificates/14166ac5dbcc4206a32f7c9b42eb5a2d",
  },
  {
    title: "Fundamentals of Cybersecurity",
    issuer: "Codecademy",
    meta: "ID: 06984a07",
    url: "https://www.codecademy.com/profiles/0xTeme/certificates/06984a073b064e61879cca3e82a9b3d2",
  },
  {
    title: "OverTheWire: Bandit",
    issuer: "Linux / SSH Security Wargame",
    meta: "Completed",
    url: "https://overthewire.org/wargames/bandit/",
  },
];
