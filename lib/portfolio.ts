export interface NavLink {
  label: string;
  href: string;
}

export interface Metric {
  value: string;
  label: string;
  color: "primary" | "secondary";
}

export interface SkillCategory {
  icon: string;
  title: string;
  variant: "primary" | "secondary";
  tags: string[];
}

export interface FeaturedProject {
  type: "featured";
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface CompactProject {
  type: "compact";
  icon: string;
  title: string;
  description: string;
  tags?: string[];
  highlights?: string[];
  caseStudyHref?: string;
}

export type Project = FeaturedProject | CompactProject;

export interface ExperienceEntry {
  period: string;
  title: string;
  company: string;
  description: string;
  isCurrent?: boolean;
}

export interface Education {
  degree: string;
  institution: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export const resume = {
  href: "/Rhythm-Dubey-Resume.pdf",
  downloadName: "Rhythm-Dubey-Resume.pdf",
};

export const hero = {
  location: "Jodhpur, India — Open to Remote",
  name: "Rhythm Dubey",
  title: "Backend Software Engineer —",
  titleHighlight: "PHP, Laravel & SaaS Systems",
  bio: "4+ years building, migrating, and maintaining production web applications in PHP, Laravel, and MySQL. Sole owner of a live property-management SaaS: client requirements, Stripe payments and payouts, third-party integrations, deployments, and production support.",
  ctaLabel: "Get in Touch",
  ctaHref: "mailto:rhythm.dubey.connect@gmail.com",
  statusLabel: "Open to new opportunities",
  focusLabel: "// current_focus",
  focusText: "Laravel/Filament modernization & AI-assisted delivery",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDwl8idr9Zc_b3sVEbZUmDiVxuq1XgIZX6o3Dus2joeqd6uWHkKdxtovN4GgRaoZdGLFOxNkqaZEuPC3DuabuPqjEgkd4SittQtV_o-wMOkyCvPToJhWfg6mnnP5KjA4Hf3NEQynC60WIEzB5ENZk57PrXCQfLTgJBMH6XLzJG0_jDMOQB_GgwLY3WKRlXhvoUNzyGCQlTS0wZ6tsLR1GXjkaXiRrxFJ9wvRDndn2XPVwwScW9nI3NK5X6Ajk6iED28TOqOzxvVlo",
  imageAlt:
    "A cinematic close-up of a high-end mechanical keyboard illuminated by cyan and emerald neon light strips in a dark, tech-focused environment.",
};

export const metrics: Metric[] = [
  { value: "4+", label: "Years Experience", color: "primary" },
  { value: "50+", label: "Modules Migrated", color: "secondary" },
  { value: "1.5 yrs", label: "Sole SaaS Ownership", color: "primary" },
  { value: "60+", label: "AI Redesign Proposals", color: "secondary" },
];

export interface PhilosophyParagraph {
  text: string;
  highlight?: string;
  highlightClass?: string;
  suffix?: string;
}

export interface Philosophy {
  eyebrow: string;
  title: string;
  paragraphs: PhilosophyParagraph[];
}
export const philosophy: Philosophy = {
  eyebrow: "How I Work",
  title: "Production First",
  paragraphs: [
    {
      text: "I work mainly in ",
      highlight: "PHP, Laravel & MySQL",
      suffix:
        ", turning client requirements into features that hold up in production.",
    },
    {
      text: "Most of my work is on ",
      highlight: "live SaaS and CRM platforms",
      highlightClass: "text-secondary",
      suffix:
        ": modernizing legacy Core PHP to Laravel/Filament, Stripe payments and payouts, third-party API integrations, and AWS deployments.",
    },
    {
      text: "I use AI-assisted development (Claude Code, Cursor) to move faster, and I review and test every change before it ships.",
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    icon: "terminal",
    title: "Backend Core",
    variant: "primary",
    tags: ["PHP", "Laravel", "Filament", "Livewire", "CodeIgniter", "REST APIs", "MVC"],
  },
  {
    icon: "layers",
    title: "Frontend",
    variant: "secondary",
    tags: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "jQuery", "Blade"],
  },
  {
    icon: "shield_lock",
    title: "Auth & Security",
    variant: "primary",
    tags: ["Sanctum", "OAuth", "2FA", "Policies/Gates (RBAC)", "Cron Jobs", "Query Optimization"],
  },
  {
    icon: "cloud",
    title: "Data, Cloud & Messaging",
    variant: "secondary",
    tags: ["MySQL", "AWS EC2", "AWS SES", "AWS SNS", "Firebase Cloud Messaging", "Pusher / Laravel Echo"],
  },
  {
    icon: "payments",
    title: "Integrations",
    variant: "primary",
    tags: ["Stripe Connect", "Stripe Identity", "TransUnion", "Signable", "SmartSearch", "Giraffe360", "CCAvenue", "PhonePe", "PayU"],
  },
  {
    icon: "smart_toy",
    title: "AI & Tooling",
    variant: "secondary",
    tags: ["Claude Code", "Cursor", "Git", "GitHub", "Postman", "JIRA", "Trello"],
  },
];

export const projects: Project[] = [
  {
    type: "featured",
    category: "Property Management SaaS",
    title: "My Rental Spot",
    description:
      "Sole developer on a live SaaS for ~1.5 years after handover. Built multi-bank-account payouts per user with Stripe Connected Accounts, Stripe Identity tenant verification, REST APIs for the mobile app, push notifications, 2FA, and real-time messaging. Deployed on AWS EC2.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnbCIwsLuwY1dh5c2O7qOBO4xoFHMldLli_LAAWh4xmWOkuWmOR7QmHd2rkd3P1fM1cdxmwMbrxqQrt3tWeKRRf7x0fDIA8hKj5uznGyb8dzBX2AXN3X45eWbqJBI1XnEggsnlX0a4zsCg_vEIaGk0nB3EaFAvl7QppbUrKWrsQwNMRBItgZuGPWs80FMgU11_PHgsHxpS0eoc7aDFm_qxbnBupb1IqfjdyfEo0iO7WoA-vjIroVlyDrf_uyihMx7xdMaFbH5vsAI",
    imageAlt:
      "Property management SaaS dashboard with analytics, financial operations, tenant management, and administrative controls.",
  },
  {
    type: "compact",
    icon: "database_upload",
    title: "Saturio CRM Migration",
    description:
      "Migrated 50+ core business modules (Vendor, Guarantor, Directory, Applicant) from legacy Core PHP to Laravel/Filament, delivering 203 of 552 migration tickets (~37%). Integrated Signable, SmartSearch, and Giraffe360, and fixed production HTTP 500s caused by heavy eager loading and duplicate queries.",
    highlights: ["Laravel/Filament", "203 / 552 Tickets", "Policies/Gates"],
  },
  {
    type: "compact",
    icon: "auto_awesome",
    title: "AI Design-Automation Tool",
    description:
      "Internal tool (Node.js, Claude Code CLI) that generates multi-page website redesigns from requirements, with version branching and parallel job queues. Used to produce 60+ client redesign proposals.",
    tags: ["Node.js", "Claude Code CLI", "Job Queues"],
  },
  {
    type: "compact",
    icon: "apartment",
    title: "Rentler — Rental Marketplace",
    description:
      "Audited and completed an in-progress marketplace: fixed core payment calculation defects, extended REST APIs, and integrated a Python/OpenCV face-verification script into the Laravel backend workflow.",
    tags: ["Laravel", "REST APIs", "Python/OpenCV"],
  },
  {
    type: "compact",
    icon: "restaurant",
    title: "Catering Order Management",
    description:
      "Order management system covering order tracking, event scheduling, and PDF and label generation.",
    tags: ["CodeIgniter", "MySQL", "PDF Generation"],
  },
  {
    type: "compact",
    icon: "storefront",
    title: "Handicraft & Furniture E-commerce",
    description:
      "Quotation management and e-commerce platforms with authentication, product catalogues, cart, checkout, and quotation generation. White-label deployments per client with CCAvenue, PhonePe, and PayU.",
    tags: ["CodeIgniter", "MySQL", "Payment Gateways"],
  },
];

export const education: Education = {
  degree: "BCA — 84%",
  institution: "Lachoo Memorial College, Jodhpur · 2019–2022",
};

export const experienceEntries: ExperienceEntry[] = [
  {
    period: "Apr 2024 – Present",
    title: "Developer",
    company: "Web Techno Softwares, Jodhpur",
    description:
      "AI Team (Nov 2026 – present): delivering client features and internal tools with Claude Code, including a design-automation tool used for 60+ redesign proposals. Before that: migrated 50+ Saturio CRM modules from Core PHP to Laravel/Filament, owned My Rental Spot end to end for ~1.5 years (Stripe Connect payouts, mobile APIs, AWS EC2 deployments), completed the Rentler marketplace, and guided a junior developer.",
    isCurrent: true,
  },
  {
    period: "Nov 2023 – Feb 2024",
    title: "Web Developer",
    company: "Fistreet Systems",
    description:
      "Built a catering order management system in CodeIgniter/MySQL (order tracking, event scheduling, PDF and label generation), plus custom Laravel CRM modules and responsive business websites.",
  },
  {
    period: "Nov 2022 – Oct 2023",
    title: "Web Developer",
    company: "Webitute",
    description:
      "Built quotation management and e-commerce platforms in CodeIgniter/MySQL for handicraft and furniture businesses, delivered white-label deployments per client, integrated CCAvenue, PhonePe, and PayU, and managed Hostinger production environments.",
  },
  {
    period: "Jun 2022 – Oct 2022",
    title: "Junior Web Developer",
    company: "Web Techno Softwares",
    description:
      "Developed features and fixed defects across Laravel and CodeIgniter applications (My Rental Spot, iMove360 CRM, Pico Thai accounting) using JIRA and Trello.",
  },
];

export const footer = {
  brand: "Rhythm.dev",
  tagline: "Backend Software Engineer",
  copyright: "© 2026 Rhythm Dubey",
  socialLinks: [
    { label: "Email", href: "mailto:rhythm.dubey.connect@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rhythm-dubey-7770882b8" },
    { label: "GitHub", href: "https://github.com/rhythm-dubey" },
  ] satisfies SocialLink[],
};

export const contact = {
  title: "Get in Touch",
  subtitle:
    "Have a backend role or project in mind? Let's talk.",
  fields: {
    name: { label: "Name", placeholder: "John Doe" },
    email: { label: "Email", placeholder: "john@example.com" },
    message: {
      label: "Message",
      placeholder: "Briefly describe the role or project...",
    },
  },
  submitLabel: "Send Message",
};
