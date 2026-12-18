import type { Content } from './types';

// Source: Docuimentazione md/Claudio_Carchietti_CV_FE_EN.md, Claudio_Carchietti_CV_FULL_STACK_EN.md
// and the LinkedIn "About" text in Profilo_Master_Claudio_Carchietti.md. Keep in sync with the CVs.

export const en: Content = {
  locale: 'en',
  meta: {
    title: 'Claudio Carchietti — Senior Frontend Developer',
    description:
      'Senior Frontend Developer in Milan specialising in Vue 3 and TypeScript for enterprise generative AI SaaS platforms, with full-stack experience in Nuxt, NestJS and PostgreSQL.',
    ogAlt: 'Claudio Carchietti, Senior Frontend Developer',
  },
  ui: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    languageSwitch: 'Language',
    switchTo: 'Italiano',
    nav: {
      about: 'About',
      experience: 'Experience',
      caseStudies: 'Case studies',
      skills: 'Skills',
      cv: 'CV',
      contact: 'Contact',
    },
    present: 'Present',
    stack: 'Stack',
    readCaseStudy: 'Read the case study',
    backToHome: 'Back to home',
    role: 'Role',
    period: 'Period',
    download: 'Download',
    pdf: 'PDF',
    photoAlt: 'Portrait of Claudio Carchietti',
    externalLink: 'opens in a new tab',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist.',
    footer: 'Built with Next.js and TypeScript.',
    privacy: 'No cookies, no tracking.',
    privacyWithAnalytics: 'No cookies: only anonymous visit counts, with GoatCounter.',
  },
  hero: {
    title: 'Senior Frontend Developer',
    tagline: 'Vue 3, Nuxt, TypeScript · Generative AI SaaS · Full stack with NestJS & PostgreSQL',
    profile:
      'Senior Frontend Developer specialising in Vue 3 and TypeScript for enterprise generative AI SaaS platforms. The go-to frontend engineer on my team at Contents. I also built a full-stack management platform in Nuxt and NestJS from the ground up, now being adopted by Reconcilia ADR.',
    location: 'Milan, Italy',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'Frontend developer focused on Vue 3 and TypeScript, passionate about building products that are fast, reliable and a pleasure to use.',
      "At Contents.com I'm the go-to frontend engineer for a B2B/enterprise SaaS platform that generates and orchestrates content with generative AI. I work across the whole frontend: architecture in an Nx monorepo with 16 domains, server state with TanStack Query and Pinia, real-time updates over WebSockets, rich editors built on Tiptap and CodeMirror, and AI features such as a streaming agent chat and a tool builder. I also drive our design system, turning Figma designs into reusable components documented in Storybook. The product ships in seven languages, including right-to-left Arabic.",
      "I care about quality you can verify. I practise test-driven development with Vitest, MSW, Cypress and Playwright, help define the team's coding standards, and take an active part in code review and mentoring.",
      'I also build full-stack products end to end with Nuxt, NestJS and PostgreSQL, from requirements and architecture to deployment.',
      "Lately I've been exploring AI-assisted development in depth, setting up workflows in which specialised agents help plan, build and review code without lowering the bar.",
      'Curiosity is what drives me: I like understanding how things work, learning continuously and sharing what I learn with the team.',
    ],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        role: 'Frontend Developer',
        company: 'Contents',
        caseStudy: 'generative-ai-saas-frontend',
        period: '11/2022 – Present',
        start: '2022-11',
        description:
          'B2B/enterprise SaaS platform for generating and orchestrating content with generative AI, serving enterprise clients in fashion, retail, home appliances and banking.',
        stack: ['Vue 3', 'TypeScript', 'Nx', 'Vite', 'TanStack Vue Query', 'Pinia', 'Vitest', 'Storybook'],
        bullets: [
          {
            title: 'Platform rebuild',
            text: 'after maintaining the Vue 2 version, part of the team dedicated to the full rebuild since it started: new Nx monorepo, design system, multi-organisation architecture.',
          },
          {
            title: 'Architecture & data layer',
            text: 'Nx monorepo with 16 domains and explicit dependency boundaries; led the multi-organisation, multi-workspace refactor using TanStack Vue Query v5.',
          },
          {
            title: 'Performance',
            text: "cut the main app's initial JavaScript by 37% (gzip) and the main chunk by 28% by splitting the Vite bundle and moving the editor out of first load.",
          },
          {
            title: 'AI & real-time features',
            text: 'streaming Agent Chat, a Tool Builder with async generation and self-healing error recovery, a WebSocket-based Vector Knowledge Base, and publishing connectors.',
          },
          {
            title: 'Design system & localisation',
            text: 'token-based theming with light mode, migration to Design System 2.0 and a redesigned DataGrid in Storybook 9; UI in 7 languages, including right-to-left Arabic.',
          },
          {
            title: 'Quality',
            text: 'testing with Vitest, MSW and Cypress, test coverage, CHANGELOG and release management.',
          },
          {
            title: 'Technical leadership',
            text: "set the team's frontend development standards, ongoing code reviews and a year of mentoring; frontend point of contact for backend, design and product.",
          },
        ],
      },
      {
        role: 'Full Stack Developer',
        company: 'Reconcilia ADR (contract)',
        caseStudy: 'legaltech-case-management',
        period: '07/2026 – Present',
        start: '2026-07',
        description: 'Case management platform and public website for a civil mediation body.',
        stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'NestJS', 'PostgreSQL', 'Nx'],
        bullets: [
          {
            title: 'Built from scratch',
            text: 'sole owner of analysis, development and deployment: certified email (PEC), digital signing of mediation minutes, payment tracking.',
          },
          {
            title: 'Frontend & architecture',
            text: 'Nuxt SPA with components in Storybook, authorisation logic in a TypeScript core shared with the backend, 440+ test files and CI on GitHub Actions.',
          },
          {
            title: 'Public website',
            text: 'technical SEO audit, JSON-LD structured data and a visual redesign.',
          },
        ],
      },
      {
        role: 'Full Stack Web Developer',
        company: 'Gecko Developers',
        period: '05/2022 – 10/2022',
        start: '2022-05',
        end: '2022-10',
        bullets: [
          {
            title: 'Technical side',
            text: 'in a small group of freelancers, set up the stack and the development workflow; built client websites end to end, from frontend to backend.',
          },
        ],
      },
      {
        role: 'Junior Frontend Developer',
        company: 'Nicemilk',
        period: '09/2021 – 04/2022',
        start: '2021-09',
        end: '2022-04',
        bullets: [
          {
            title: 'Client websites',
            text: 'JavaScript development with Nunjucks and database management.',
          },
        ],
      },
    ],
  },
  caseStudies: {
    heading: 'Case studies',
    intro: 'Two projects in more depth: the frontend I work on every day, and a full-stack product I built on my own.',
    items: [
      {
        slug: 'generative-ai-saas-frontend',
        title: 'Frontend of a generative AI SaaS platform',
        summary:
          'Rebuilding the frontend of Contents, a B2B/enterprise SaaS platform that generates and orchestrates content with generative AI.',
        period: '11/2022 – Present',
        role: 'Frontend Developer, on the rebuild team from day one',
        stack: [
          'Vue 3',
          'TypeScript',
          'Nx',
          'Vite',
          'TanStack Vue Query v5',
          'Pinia',
          'WebSocket',
          'Storybook 9',
          'Vitest',
          'MSW',
          'Cypress',
        ],
        highlights: [
          'Nx monorepo with 16 domains',
          '7 languages, right-to-left Arabic included',
          'Streaming AI features',
        ],
        sections: [
          {
            heading: 'Context',
            paragraphs: [
              'Contents is a B2B/enterprise SaaS platform for generating and orchestrating content with generative AI, serving enterprise clients in fashion, retail, home appliances and banking.',
              'I worked on the Vue 2 version of the platform and was on the team that rebuilt it from day one: a new Nx monorepo, a design system and a multi-organisation architecture.',
            ],
          },
          {
            heading: 'Architecture',
            bullets: [
              {
                title: 'Nx monorepo',
                text: '16 domains with explicit dependency boundaries, so each area of the product can evolve without leaking into the others.',
              },
              {
                title: 'Data layer',
                text: 'top contributor to the TanStack Vue Query data layer; I led the multi-organisation, multi-workspace refactor. Server state lives in TanStack Query, client state in Pinia.',
              },
              {
                title: 'Real time',
                text: 'updates over WebSockets, used for example by the Vector Knowledge Base.',
              },
            ],
          },
          {
            heading: 'A lighter first load',
            paragraphs: [
              {
                lead: 'Cutting the initial JavaScript without deleting code.',
                text: "The rich-text editor (Tiptap) was part of the main app's first load. I split the Vite bundle and moved the editor out of the initial load: the initial JavaScript dropped by 37% (gzip) and the main chunk by 28%. The total amount of JavaScript stays the same; what changes is what the browser has to download before the app is usable.",
              },
              'Not every split helps: moving the charts into their own chunk changed nothing, because the charting library was already loaded on demand. Measuring each change on a production build is what tells the two cases apart.',
            ],
          },
          {
            heading: 'Design system and localisation',
            bullets: [
              {
                title: 'Design system',
                text: 'top contributor to the design system and its DataGrid: token-based theming with light mode, migration to Design System 2.0 and a redesigned DataGrid; Figma designs turned into reusable components documented in Storybook 9.',
              },
              {
                title: 'Seven languages',
                text: 'the UI ships in 7 languages, including right-to-left Arabic; I built right-to-left support into the base components: buttons, chips, tabs, text fields and icons.',
              },
            ],
          },
          {
            heading: 'AI features',
            bullets: [
              { title: 'Agent Chat', text: 'streaming responses from the AI agent.' },
              {
                title: 'Tool Builder',
                text: 'asynchronous generation with self-healing error recovery.',
              },
              {
                title: 'Vector Knowledge Base',
                text: 'kept up to date over WebSockets.',
              },
              {
                title: 'Editors and publishing',
                text: 'rich editors built on Tiptap and CodeMirror, and publishing connectors.',
              },
            ],
          },
          {
            heading: 'Quality and team',
            bullets: [
              {
                title: 'Testing',
                text: 'Vitest, MSW and Cypress, test coverage, CHANGELOG and release management.',
              },
              {
                title: 'Leadership',
                text: "I set the team's frontend development standards, do ongoing code reviews, mentored for a year and am the frontend point of contact for backend, design and product.",
              },
            ],
          },
        ],
      },
      {
        slug: 'legaltech-case-management',
        title: 'LegalTech case management for civil mediation',
        summary:
          'A multi-tenant management platform for Reconcilia ADR, a civil mediation body, designed and built end to end as the sole developer.',
        period: '07/2026 – Present',
        role: 'Sole developer: requirements, architecture, development and deployment',
        stack: ['NestJS', 'PostgreSQL', 'Nuxt 4', 'Vue 3', 'TypeScript', 'Nx', 'Docker', 'GitHub Actions'],
        highlights: ['27 documented architecture decisions', '440+ test files', 'Row Level Security multi-tenancy'],
        sections: [
          {
            heading: 'Context',
            paragraphs: [
              'A case management platform for Reconcilia ADR, a civil mediation body, now being adopted by the organisation. I took care of requirements analysis, architecture, development and deployment on my own.',
            ],
          },
          {
            heading: 'Problem and outcome',
            paragraphs: [
              {
                lead: 'The problem.',
                text: 'Reconcilia ADR managed its cases with third-party software and in-house tools. Legally binding steps (PEC certified-email invitations, delivery receipts, minutes to be signed by parties, lawyers and the mediator) required manual work across separate programs.',
              },
              {
                lead: 'The outcome.',
                text: 'A single case-management system, now being adopted, starting with what the office needed first: certified-email sending with automatic receipt matching, and digitally signed minutes. Cases, contacts, meeting calendar and payments are ready as modules to switch on step by step, until the current software is replaced.',
              },
            ],
          },
          {
            heading: 'Architecture',
            bullets: [
              {
                title: 'Modular monolith',
                text: 'NestJS backend and Nuxt frontend in an Nx monorepo, around a domain core that does not depend on any framework.',
              },
              {
                title: 'Shared authorisation',
                text: 'the authorisation logic lives in a TypeScript core shared by the backend and the interface.',
              },
              {
                title: 'Multi-tenancy',
                text: 'per-organisation data isolation enforced by PostgreSQL Row Level Security as well as in code. It serves one mediation body today and is designed to serve several without schema changes.',
              },
              {
                title: 'Decisions on record',
                text: '27 documented architecture decisions (ADRs).',
              },
            ],
          },
          {
            heading: 'Security and legally valid integrations',
            bullets: [
              { title: 'Security', text: 'mandatory two-factor authentication and a tamper-proof audit log.' },
              {
                title: 'Certified email (PEC)',
                text: 'delivery receipts matched automatically over IMAP.',
              },
              {
                title: 'Digital signatures',
                text: 'mediation minutes signed through single-use links.',
              },
              {
                title: 'Background jobs',
                text: 'built on PostgreSQL advisory locks and the outbox pattern; payment tracking included.',
              },
            ],
          },
          {
            heading: 'A hard decision',
            paragraphs: [
              {
                lead: 'Matching PEC receipts when the provider rewrites the identifier.',
                text: 'Every certified email produces acceptance and delivery receipts with legal value, which must be linked back to the right communication. The obvious approach is matching the Message-ID. Inspecting a real PEC, I found the provider rewrites it: the original survives only in the X-Riferimento-Message-ID header and in the daticert.xml attached to the receipt. Matching therefore uses those two fields.',
              },
              'Unrecognised receipts are never discarded: they go to an "unmatched" queue the office can review by hand. The mailbox is shared with the current software, so the system cannot assume every receipt is its own.',
            ],
          },
          {
            heading: 'Quality and operations',
            bullets: [
              { title: 'Frontend', text: 'Nuxt SPA with components documented in Storybook.' },
              { title: 'Tests', text: '440+ test files, with CI on GitHub Actions.' },
              {
                title: 'Deployment',
                text: 'Docker on an EU-hosted VPS, with encrypted backups.',
              },
            ],
          },
          {
            heading: 'How it was built',
            paragraphs: [
              "I developed the project with Claude Code and a pipeline of specialised agents: planning, layer-specific implementation (domain core, backend, frontend), testing, review against the project's standards, documentation, and wrap-up with local CI and changelog. The rules the agents must follow live in written ADRs and standards, not in prompts. Every change goes through the same automated checks, and every decision and release stays under my review.",
            ],
          },
          {
            heading: 'The public website',
            paragraphs: [
              'Before the case-management system I worked on the organisation’s public website, reconcilia.it, kept on IONOS MyWebsite to avoid extra costs and keep a panel the staff already knew.',
            ],
            bullets: [
              {
                title: 'SEO audit and optimisation',
                text: 'titles and meta descriptions on 14 pages, a single H1 per page, image alt text.',
              },
              {
                title: 'Structured data',
                text: 'LegalService schema in JSON-LD, injected via script because the platform editor broke ld+json blocks.',
              },
              {
                title: 'Tracking clean-up',
                text: 'removed a duplicate Google Tag Manager and two obsolete Universal Analytics tags.',
              },
              { title: 'Google Search Console', text: 'property set up and registered to the client.' },
              { title: 'New design and content review', text: 'live since 27/10/2026.' },
            ],
          },
        ],
      },
    ],
  },
  skills: {
    heading: 'Skills',
    intro:
      'Frontend first, with end-to-end TypeScript: Vue and Nuxt on the frontend, Node.js, NestJS and PostgreSQL on the backend.',
    groups: [
      { title: 'Frontend', items: 'Vue 3, TypeScript, Nuxt, Pinia, TanStack Query, Vite, Nx.' },
      {
        title: 'UI & testing',
        items: 'Design systems, Storybook, SCSS, RTL and i18n, accessibility; Vitest, Playwright, Cypress.',
      },
      {
        title: 'Backend',
        items: 'Node.js, NestJS, PostgreSQL, TypeORM, REST APIs, OIDC and passkeys; PHP, Laravel.',
      },
      {
        title: 'DevOps & AI',
        items: 'Docker, GitHub Actions, nginx, AWS; agentic interfaces, Claude Code.',
      },
    ],
    educationHeading: 'Education',
    education: [{ title: 'Full Stack Web Developer Bootcamp', text: 'Boolean Careers · 2021' }],
    languagesHeading: 'Languages',
    languages: 'Italian (native), English (B2)',
  },
  cv: {
    heading: 'Download my CV',
    intro: 'Two versions, each in English and Italian.',
    frontend: 'Frontend CV',
    fullstack: 'Full Stack CV',
  },
  contact: {
    heading: 'Contact',
    intro: 'The quickest way to reach me is by email. You can also find me on LinkedIn and GitHub.',
    email: 'Email',
  },
};
