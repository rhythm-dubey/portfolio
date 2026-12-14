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
  period: string;
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface CompactProject {
  type: "compact";
  icon: string;
  period?: string;
  title: string;
  description: string;
  tags?: string[];
  highlights?: string[];
  caseStudyHref?: string;
}

export type Project = FeaturedProject | CompactProject;

export interface ExperienceEngagement {
  title: string;
  period: string;
  bullets: string[];
}

export interface ExperienceEntry {
  period: string;
  title: string;
  company: string;
  description?: string;
  bullets?: string[];
  engagements?: ExperienceEngagement[];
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
  location: "Jodhpur, Rajasthan, India — Open to Remote",
  name: "Rhythm Dubey",
  title: "Backend Software Engineer —",
  titleHighlight: "PHP, Laravel & MySQL",
  bio: "Backend-focused full-stack developer with 4+ years of experience in PHP, Laravel, and MySQL. Experienced in payment workflows, third-party API integration, legacy application modernisation, and production support for property and rental platforms. Uses AI coding tools (Claude Code, Cursor) with manual review and testing.",
  ctaLabel: "Get in Touch",
  ctaHref: "mailto:rhythm.dubey.connect@gmail.com",
  statusLabel: "Open to new opportunities",
  focusLabel: "// current_focus",
  focusText: "AI-assisted delivery, Laravel/Filament & Next.js",
  imageUrl: "/images/hero-workspace.jpg",
  imageAlt:
    "A cinematic close-up of a matte-black mechanical keyboard illuminated by emerald and cyan accent lights on a dark engineering desk.",
};

export const metrics: Metric[] = [
  { value: "4+", label: "Years Experience", color: "primary" },
  { value: "1/3+", label: "CRM Migration Tickets", color: "secondary" },
  { value: "7+", label: "Production Platforms", color: "primary" },
  { value: "4", label: "Payment Gateways", color: "secondary" },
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
      text: "I'm a backend-focused full-stack developer with 4+ years in ",
      highlight: "PHP, Laravel & MySQL",
      suffix:
        ", building and supporting production systems for property, rental, and service platforms.",
    },
    {
      text: "My day-to-day centers on ",
      highlight: "payments, API integrations & legacy modernisation",
      highlightClass: "text-secondary",
      suffix:
        ": Stripe cards, ACH, direct debit, webhooks, multi-bank payouts, Laravel/Filament migrations, and AWS production support.",
    },
    {
      text: "I use AI coding tools (Claude Code, Cursor) to deliver faster—including Next.js, Payload CMS, and Node.js builds—with manual review and testing before release.",
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    icon: "terminal",
    title: "Backend Core",
    variant: "primary",
    tags: [
      "PHP",
      "Laravel",
      "Filament",
      "Livewire",
      "CodeIgniter",
      "REST APIs",
      "Eloquent",
      "Queues & Cron Jobs",
      "Auth & RBAC Policies",
    ],
  },
  {
    icon: "layers",
    title: "Frontend",
    variant: "secondary",
    tags: [
      "JavaScript",
      "Blade",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "jQuery / AJAX",
    ],
  },
  {
    icon: "cloud",
    title: "Databases & Cloud",
    variant: "primary",
    tags: ["MySQL", "PostgreSQL", "SQL", "AWS EC2", "AWS SES", "AWS SNS"],
  },
  {
    icon: "payments",
    title: "Payments",
    variant: "secondary",
    tags: [
      "Stripe Cards & ACH",
      "Direct Debit",
      "Webhooks & Refunds",
      "Multi-Account Payouts",
      "Stripe Identity",
      "CCAvenue",
      "PhonePe",
      "PayU",
    ],
  },
  {
    icon: "hub",
    title: "Integrations & Real-Time",
    variant: "primary",
    tags: [
      "Pusher",
      "E-Signature APIs",
      "AML & Credit Screening",
      "Transactional Email",
      "Push Notifications",
      "Virtual Tours",
    ],
  },
  {
    icon: "smart_toy",
    title: "AI-Assisted & Tooling",
    variant: "secondary",
    tags: [
      "Claude Code",
      "Cursor",
      "Next.js",
      "Payload CMS",
      "Node.js",
      "Git & GitHub",
      "Postman",
      "JIRA & Trello",
    ],
  },
];

export const projects: Project[] = [
  {
    type: "featured",
    category: "Property Management SaaS",
    period: "May 2024 – Mar 2026",
    title: "Property Management SaaS Platform",
    description:
      "Served as main developer for a live platform covering feature delivery, issue resolution, client calls, AWS EC2 deployments, and production support. Built rent payment workflows (card & bank payments, autopay, late fees, pro-rated rent, multi-bank payouts), an owner portal with financials and exportable reports, real-time notifications, live chat, identity verification, insurance quotes, social login, and mobile app APIs.",
    highlights: ["Stripe Payouts", "Owner Portal", "Real-Time Chat", "AWS EC2"],
    imageUrl: "/images/featured-saas.jpg",
    imageAlt:
      "Dark-mode property management SaaS analytics and payment workflow dashboard visualization.",
  },
  {
    type: "compact",
    icon: "database_upload",
    period: "Sep 2025 – Nov 2026",
    title: "Property Management CRM Migration",
    description:
      "Migrated core business modules, scheduled jobs, and email workflows from legacy PHP to Laravel/Filament, closing over a third of the migration tickets. Built accounting features (bank payment exports with audit log, commission rules, rent reviews, invoice rounding), integrated e-signature, AML screening, virtual tour, and email APIs, resolved slow pages and 500 errors with query tuning and indexes, and refactored authorization policies with permission caching.",
    highlights: ["Laravel / Filament", "1/3+ Tickets Closed", "Policy Caching"],
  },
  {
    type: "compact",
    icon: "calendar_month",
    period: "Nov 2026 – Present · AI-Assisted",
    title: "Service Booking Website",
    description:
      "Sole developer of a full-stack service booking platform built with Next.js, Payload CMS, and PostgreSQL covering package bookings, online payments, refunds, and customer intake forms.",
    tags: ["Next.js", "Payload CMS", "PostgreSQL", "Payments & Refunds"],
  },
  {
    type: "compact",
    icon: "apartment",
    period: "Nov 2024 – Jul 2025",
    title: "Rental Marketplace",
    description:
      "Took over a partly built platform and became its largest code contributor across web, admin, and mobile APIs. Built online payments including direct debit, scheduled autopay, refunds, and webhook handling, plus order APIs for delivery, returns, cancellations, and pricing.",
    tags: ["Laravel", "Direct Debit", "Webhooks", "Order APIs"],
  },
  {
    type: "compact",
    icon: "auto_awesome",
    period: "Nov 2026 – Present · AI-Assisted",
    title: "AI-Assisted Internal Tools",
    description:
      "Built an internal Node.js tool that drafts website redesigns from requirements with versioning and parallel job processing, alongside an internal Laravel task management application with notifications, attachments, and token-secured access for AI tools.",
    tags: ["Node.js", "Laravel", "Parallel Jobs", "Token Auth"],
  },
  {
    type: "compact",
    icon: "monitoring",
    period: "Nov 2026 – Present · AI-Assisted",
    title: "IT Monitoring Platform Enhancements",
    description:
      "Delivered passkey sign-in, remote software installation workflows, and custom device monitoring capabilities on an existing IT monitoring platform.",
    tags: ["Passkeys", "Remote Install", "Device Monitoring"],
  },
  {
    type: "compact",
    icon: "restaurant",
    period: "Nov 2023 – Feb 2024",
    title: "Catering Order System",
    description:
      "Built a catering order system in CodeIgniter and MySQL covering order tracking, event scheduling, PDFs, and label generation.",
    tags: ["CodeIgniter", "MySQL", "PDF & Labels"],
  },
  {
    type: "compact",
    icon: "storefront",
    period: "Nov 2022 – Oct 2023",
    title: "White-Label E-Commerce & Quotations",
    description:
      "Built quotation and e-commerce platforms in CodeIgniter and MySQL for handicraft and furniture businesses covering catalogue, cart, checkout, and quotes. Set up per-client white-label versions, integrated CCAvenue, PhonePe, and PayU, and managed Hostinger servers.",
    tags: ["CodeIgniter", "MySQL", "CCAvenue / PhonePe / PayU"],
  },
];

export const education: Education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Lachoo Memorial College, Jodhpur · 2019 – 2022",
};

export const experienceEntries: ExperienceEntry[] = [
  {
    period: "Apr 2024 – Present",
    title: "Developer",
    company: "Web Techno Softwares, Jodhpur",
    isCurrent: true,
    engagements: [
      {
        title: "Client projects and internal tools (AI team)",
        period: "Nov 2026 – Present · AI-assisted delivery",
        bullets: [
          "Sole developer of a service booking website (Next.js, Payload CMS, PostgreSQL) covering package bookings, online payments, refunds, and customer intake forms.",
          "Built an internal Node.js tool that drafts website redesigns from requirements, with versioning and parallel job processing.",
          "Built an internal Laravel task management application with notifications, attachments, and token-secured access for AI tools.",
          "Delivered passkey sign-in, remote software installation, and custom device monitoring on an existing IT monitoring platform.",
        ],
      },
      {
        title: "Property management CRM: legacy PHP to Laravel/Filament",
        period: "Sep 2025 – Nov 2026",
        bullets: [
          "Migrated core business modules, scheduled jobs, and email workflows to Laravel/Filament, closing over a third of the migration tickets.",
          "Developed accounting features including bank payment exports with an audit log, commission rules, rent reviews, and invoice rounding.",
          "Integrated e-signature, AML screening, virtual tour, and transactional email APIs.",
          "Resolved slow pages and production 500 errors by removing redundant queries and adding database indexes.",
          "Refactored authorization policies across the application and added permission caching.",
        ],
      },
      {
        title: "Property management SaaS platform",
        period: "May 2024 – Mar 2026",
        bullets: [
          "Served as main developer for a live platform: feature delivery, issue resolution, client calls, AWS EC2 deployments, and production support.",
          "Developed rent payment workflows covering card and bank payments, autopay, late fees, pro-rated rent, and payouts to multiple bank accounts.",
          "Built an owner portal with dashboard, financials, bills, and exportable reports.",
          "Replaced polling with real-time notifications and added live chat support.",
          "Added identity verification, insurance quotes, and social login, and extended mobile app APIs.",
          "Supported the onboarding of a junior developer.",
        ],
      },
      {
        title: "Rental marketplace",
        period: "Nov 2024 – Jul 2025",
        bullets: [
          "Took over a partly built platform and became its largest code contributor across web, admin, and mobile APIs.",
          "Built online payments including direct debit, scheduled autopay, refunds, and webhook handling.",
          "Developed order APIs for delivery, returns, cancellations, and pricing.",
        ],
      },
    ],
  },
  {
    period: "Nov 2023 – Feb 2024",
    title: "Web Developer",
    company: "Fistreet Systems",
    bullets: [
      "Built a catering order system in CodeIgniter/MySQL: order tracking, event scheduling, PDFs, and labels.",
      "Delivered custom Laravel CRM modules and responsive business websites.",
    ],
  },
  {
    period: "Nov 2022 – Oct 2023",
    title: "Web Developer",
    company: "Webitute",
    bullets: [
      "Built quotation and e-commerce sites in CodeIgniter/MySQL for handicraft and furniture businesses, covering catalogue, cart, checkout, and quotes.",
      "Set up per-client white-label versions, integrated CCAvenue, PhonePe, and PayU, and managed Hostinger servers.",
    ],
  },
  {
    period: "Jun 2022 – Oct 2022",
    title: "Junior Web Developer",
    company: "Web Techno Softwares, Jodhpur",
    bullets: [
      "Built features and fixed bugs in Laravel and CodeIgniter applications, including a CRM and an accounting system.",
    ],
  },
];

export const footer = {
  brand: "Rhythm.dev",
  tagline: "Backend Software Engineer (PHP / Laravel)",
  copyright: "© 2026 Rhythm Dubey",
  socialLinks: [
    { label: "Email", href: "mailto:rhythm.dubey.connect@gmail.com" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rhythm-dubey-7770882b8",
    },
    { label: "GitHub", href: "https://github.com/rhythm-dubey" },
  ] satisfies SocialLink[],
};

export const contact = {
  title: "Get in Touch",
  subtitle: "Have a backend role or project in mind? Let's talk.",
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
