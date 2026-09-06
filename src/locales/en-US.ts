/**
 * English (US) message dictionary — must structurally satisfy the zh-CN
 * schema (verified by `satisfies` and by locale parity tests).
 */
import type { LocaleSchema } from './zh-CN'

export const enUS = {
  a11y: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'home',
    github: 'GitHub',
    switchLanguage: 'Switch language',
    themePrefix: 'Theme',
    theme: { light: 'Light', dark: 'Dark', system: 'System' },
    loading: 'Loading',
    diagramScene: 'DigitalScope Diagram preview: ER entities and a Chen relationship diamond',
  },
  nav: {
    products: 'Products',
    tools: 'Tools',
    updates: 'Updates',
    about: 'About',
  },
  cta: {
    exploreProducts: 'Explore Products',
    whatsNew: "What's New",
    openApp: 'Open App',
    visit: 'Visit',
    preview: 'Preview',
    viewAll: 'View all →',
    aboutLab: 'About the Lab →',
    backHome: 'Back to Home',
    browseProducts: 'Browse Products →',
  },
  status: {
    online: 'Operational',
    beta: 'Beta',
    development: 'In Development',
    maintenance: 'Maintenance',
    offline: 'Offline',
  },
  statusSummary: {
    services: 'services',
    online: 'operational',
    beta: 'beta',
    development: 'in development',
    maintenance: 'maintenance',
    offline: 'offline',
  },
  updateType: {
    release: 'Release',
    milestone: 'Milestone',
    post: 'Post',
    announcement: 'Announcement',
  },
  hero: {
    eyebrow: 'Independent Software Lab',
    titleA: 'See clearly.',
    titleB: 'Build precisely.',
    sub: 'An independent software lab building diagramming platforms, developer tools, and browser-based utilities — from concept to production.',
  },
  home: {
    spotlightEyebrow: 'Featured Product',
    matrix: {
      eyebrow: 'Products & Services',
      title: 'The ecosystem, at a glance',
      desc: 'The product and service matrix — every service is deployed, upgraded, and isolated independently; the portal is about discovery and connection.',
    },
    tools: {
      eyebrow: 'Developer Tools',
      title: 'A toolbox, under construction',
      desc: 'The first batch focuses on SQL, JSON, and encoding utilities — all running locally in your browser, no backend required.',
    },
    lab: {
      eyebrow: 'Lab & Projects',
      title: 'Built in the open',
      desc: 'Experimental projects and open-source repositories will be collected on the Projects page (v0.2). Current focus: Diagram and the tools platform.',
    },
    updates: {
      eyebrow: 'Latest Updates',
      title: 'From the lab journal',
      desc: 'Releases, milestones, and announcements — the lab\u2019s operating record.',
    },
    aboutBand: {
      eyebrow: 'About the Lab',
      cta: 'About the Lab →',
      principles: [
        {
          label: 'Independent',
          title: 'Independent',
          desc: 'A one-person lab with independent decisions — small, complete, and built to evolve sustainably.',
        },
        {
          label: 'Configuration Driven',
          title: 'Configuration Driven',
          desc: 'Adding a service is one config entry; pages generate themselves — data and presentation stay separate.',
        },
        {
          label: 'Build for Extension',
          title: 'Build for Extension',
          desc: 'The portal only does Brand · Discover · Connect; services run on their own subdomains with independent failure isolation.',
        },
      ],
    },
  },
  products: {
    eyebrow: 'Product Matrix',
    title: 'Products & Services',
    desc: 'Every product and ecosystem service in the lab. Each entry runs on its own subdomain with independent upgrades and failure isolation; the portal discovers and connects.',
    categories: {
      product: 'Products',
      tool: 'Platform & Tools',
      service: 'Supporting Services',
      project: 'Projects',
    },
  },
  toolsPage: {
    eyebrow: 'Developer Tools',
    title: 'Tools',
    desc: 'A matrix of developer utilities — everything runs locally in your browser: no backend, your data never leaves your machine. The platform and the first tools are in development.',
    empty: 'The tool matrix is under development; the first tools will be published here once live.',
    groupsNav: 'Tool groups',
    groupEyebrow: 'Tool Group',
  },
  updatesPage: {
    eyebrow: 'Lab Journal',
    title: 'Updates',
    desc: 'Releases, milestones, and announcements — the operating record of the lab, in sync with each product\u2019s changelog.',
    timeline: 'Timeline',
  },
  about: {
    eyebrow: 'The Lab',
    title: 'About DigitalScopeLab',
    whatTitle: 'What this is',
    whatP1:
      'DigitalScopeLab is an independent software lab. The main domain carries brand, discovery, and connection; every product and service runs on its own subdomain — independently developed, deployed, upgraded, and isolated.',
    whatP2:
      'Current focus: DigitalScope Diagram (online diagramming, beta), DevPrompt (AI-assisted developer toolkit), and the Tools matrix.',
    principlesTitle: 'Principles',
    principles: [
      { label: 'Independent', desc: 'Independent development — small, complete, built to evolve.' },
      {
        label: 'Configuration Driven',
        desc: 'One config entry per service; pages generate themselves.',
      },
      { label: 'Build for Extension', desc: 'The portal only does Brand · Discover · Connect.' },
      { label: 'Static First', desc: 'No backend unless truly needed — extension seams first.' },
    ],
    stackTitle: 'Tech stack',
    stack: [
      'Vue 3 · TypeScript strict',
      'Vite · vite-ssg prerendering',
      'Native CSS design system (Design Tokens)',
      'Vitest · ESLint · Prettier',
      'Nginx · fully static deployment',
    ],
    ecoEyebrow: 'Ecosystem',
    ecoTitle: 'Domain ecosystem',
    ecoDesc:
      'How the portal relates to its services: the portal never imports subproject code — its knowledge comes from configuration today and from APIs tomorrow.',
    domainNotes: {
      apex: 'Brand portal — you are here',
      diagram: 'Online diagramming · Beta',
      blog: 'Tech blog · Operational',
      nav: 'Personal navigation · Operational',
    } as Record<string, string>,
    contactEyebrow: 'Contact',
    contactTitle: 'Contact',
    contactDesc: 'External profiles and contact channels are being prepared; they will be announced here.',
    contactPending: 'EXTERNAL PROFILES — PENDING',
  },
  notFound: {
    code: 'Error 404',
    title: 'Signal lost.',
    desc: 'This page does not exist or has been moved.',
    browse: 'Browse Products →',
  },
  footer: {
    tagline: 'Independent Software Lab & Digital Workspace',
    sitemap: 'Sitemap',
    ecosystem: 'Ecosystem',
    connect: 'Connect',
    connectPending: 'External profiles coming later',
    planned: 'Status Platform · planned',
    copyright: 'Independent Software Lab',
  },
  common: {
    comingSoon: 'Coming Soon',
  },
} satisfies LocaleSchema
