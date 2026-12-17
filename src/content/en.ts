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
    footer: 'Built with Next.js and TypeScript. No cookies, no tracking.',
  },
  hero: {
    title: 'Senior Frontend Developer',
    tagline: 'Vue 3, Nuxt, TypeScript · Generative AI SaaS · Full stack with NestJS & PostgreSQL',
    profile:
      "Senior Frontend Developer specialising in Vue 3 and TypeScript for enterprise generative AI SaaS platforms. At Contents I grew from junior to the team's go-to frontend engineer; in parallel, I built a full-stack management platform in Nuxt and NestJS from the ground up, now being adopted by Reconcilia ADR.",
    location: 'Milan, Italy',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'Frontend developer focused on Vue 3 and TypeScript, passionate about building products that are fast, reliable and a pleasure to use.',
      "At Contents.com I'm the go-to frontend engineer for a B2B/enterprise SaaS platform that generates and orchestrates content with generative AI. I work across the whole frontend: architecture in an Nx monorepo with 16 domains, server state with TanStack Query and Pinia, real-time updates over WebSockets, rich editors built on Tiptap and CodeMirror, and AI features such as a streaming agent chat and a tool builder. I also drive our design system, turning Figma designs into reusable components documented in Storybook. The product ships in seven languages, including right-to-left Arabic.",
      "I care about quality you can verify. I practise test-driven development with Vitest, MSW and Playwright, help define the team's coding standards, and take an active part in code review and mentoring.",
      'Outside my day job I build full-stack products end to end with Nuxt, NestJS and PostgreSQL, from requirements and architecture to deployment.',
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
        period: '11/2022 – Present',
        start: '2022-11',
        description:
          'B2B/enterprise SaaS platform for generating and orchestrating content with generative AI, serving enterprise clients in fashion, retail, home appliances and banking.',
        stack: ['Vue 3', 'TypeScript', 'Nx', 'Vite', 'TanStack Vue Query', 'Pinia', 'Vitest', 'Storybook'],
        bullets: [
          {
            title: 'Platform rebuild',
            text: 'from maintaining the Vue 2 version to the full rebuild, on the team from day one in 2024: new Nx monorepo, design system, multi-organisation architecture.',
          },
          {
            title: 'Architecture & data layer',
            text: 'Nx monorepo with 16 domains and explicit dependency boundaries; led the multi-organisation, multi-workspace refactor using TanStack Vue Query v5.',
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
            text: 'testing with Vitest, MSW and Playwright, test coverage, CHANGELOG and release management.',
          },
          {
            title: 'Technical leadership',
            text: "set the team's frontend development standards, ongoing code reviews and a year of mentoring; frontend point of contact for backend, design and product.",
          },
        ],
      },
      {
        role: 'Full Stack Developer',
        company: 'Reconcilia ADR (freelance)',
        period: '07/2026 – Present',
        start: '2026-07',
        note: 'part-time',
        description: 'Case management platform and public website for a civil mediation body.',
        stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'NestJS', 'PostgreSQL', 'Nx'],
        bullets: [
          {
            title: 'Built from scratch',
            text: 'sole owner of analysis, development and deployment, alongside my role at Contents: certified email (PEC), digital signing of mediation minutes, payment tracking.',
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
        company: 'Gecko Developers (freelance)',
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
        period: '11/2022 – Present · rebuild since 2024',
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
          'Playwright',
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
              'I joined in November 2022 and worked on the Vue 2 version of the platform. In 2024 I was on the team that rebuilt it from day one: a new Nx monorepo, a design system and a multi-organisation architecture.',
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
                text: 'I led the multi-organisation, multi-workspace refactor using TanStack Vue Query v5; server state lives in TanStack Query, client state in Pinia.',
              },
              {
                title: 'Real time',
                text: 'updates over WebSockets, used for example by the Vector Knowledge Base.',
              },
            ],
          },
          {
            heading: 'Design system and localisation',
            bullets: [
              {
                title: 'Design system',
                text: 'token-based theming with light mode, migration to Design System 2.0 and a redesigned DataGrid; Figma designs turned into reusable components documented in Storybook 9.',
              },
              {
                title: 'Seven languages',
                text: 'the UI ships in 7 languages, including right-to-left Arabic.',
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
                text: 'Vitest, MSW and Playwright, test coverage, CHANGELOG and release management.',
              },
              {
                title: 'Leadership',
                text: "I set the team's frontend development standards, do ongoing code reviews, mentored for a year and am the frontend point of contact for backend, design and product.",
              },
            ],
          },
        ],
        confidentiality:
          'Contents is my current employer: client names, screenshots of the product and internal figures are confidential and are not shown here.',
      },
      {
        slug: 'legaltech-case-management',
        title: 'LegalTech case management for civil mediation',
        summary:
          'A multi-tenant management platform for a civil mediation body, designed and built end to end as the sole developer.',
        period: '07/2026 – Present · part-time',
        role: 'Sole developer: requirements, architecture, development and deployment',
        stack: ['NestJS', 'PostgreSQL', 'Nuxt 4', 'Vue 3', 'TypeScript', 'Nx', 'Docker', 'GitHub Actions'],
        highlights: ['27 documented architecture decisions', '440+ test files', 'Row Level Security multi-tenancy'],
        sections: [
          {
            heading: 'Context',
            paragraphs: [
              'A case management platform for a civil mediation body, built as a freelancer alongside my role at Contents. I took care of requirements analysis, architecture, development and deployment on my own.',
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
                text: 'enforced with PostgreSQL Row Level Security.',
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
        ],
        confidentiality:
          'The platform handles personal data of the parties in mediation proceedings, so there are no screenshots or data here, and the repository is private.',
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
