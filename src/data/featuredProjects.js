// ============================================================
// OLLIE LAYOUT SWITCHER - Change this to preview different layouts:
// 
// 'phones-hero'         → Title at top, large phones as hero, details below
// 'stack-beside-title'  → Title left, grouped stack right, phones + content below  
// 'two-column-story'    → Phones left, full story stacked on right
// ============================================================
const OLLIE_LAYOUT = 'phones-hero';  // ← CHANGE THIS LINE

// Base Ollie data
const ollieBase = {
  id: 'ollie',
  contentLayout: 'case-study',
  label: '02 / Mobile Build',
  title: 'Ollie',
  description:
    'AI-powered productivity app that helps users turn natural language into organized tasks, reminders, and actionable plans.',
  aboutText:
    'Ollie is an AI-powered productivity app that transforms natural language into organized tasks and reminders. Users can speak or type what they need to do, and the app structures those ideas into actionable plans. Built as a collaborative mobile development project, Ollie focuses on making planning feel faster and less overwhelming.',
  role: {
    title: 'My Contribution',
    text: 'As Scrum Master and a frontend contributor on a team of four, I helped guide sprint planning, coordinate project tasks, and contribute to the app\'s user experience. My work focused primarily on onboarding, settings, authentication-aware navigation, and overall UI refinement throughout the development process.',
  },
  stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'Gemini API'],
  stackGroups: [
    {
      label: 'Frontend',
      items: ['React Native', 'TypeScript', 'Expo'],
    },
    {
      label: 'Backend & Data',
      items: ['Supabase'],
    },
    {
      label: 'AI Integration',
      items: ['Gemini API'],
    },
  ],
  featureTechMap: [
    {
      icon: '🎤',
      feature: 'Voice Input',
      tech: ['Speech Recognition', 'Gemini API'],
    },
    {
      icon: '📋',
      feature: 'Task Management',
      tech: ['React Native', 'Supabase'],
    },
    {
      icon: '🔐',
      feature: 'Authentication',
      tech: ['Supabase Auth'],
    },
    {
      icon: '📱',
      feature: 'Cross-Platform',
      tech: ['React Native', 'Expo', 'TypeScript'],
    },
  ],
  ollieLayout: OLLIE_LAYOUT,
  frame: 'phone',
  previewLayout: 'dual-phone',
  previewBackdrop: 'aurora',
  previewBackdropPicker: false,
  previewCaption: null,
  previews: [
    {
      video: '/videos/ollie/ollie-onboarding.mp4',
      poster: '/images/ollie/onboarding-screen.png',
      image: '/images/ollie/onboarding-screen.png',
      empty: false,
      contentFit: 'cover',
      alt: 'Ollie mobile app onboarding screen',
      animate: true,
      playbackRate: 0.75,
    },
    {
      video: '/videos/ollie/chat-todo.mp4',
      poster: '/images/ollie/to-do-list-interface-screen.png',
      image: null,
      empty: false,
      contentFit: 'cover',
      alt: 'Ollie chat and task list screen',
      animate: true,
      playbackRate: 1.5,
    },
  ],
  preview: {
    video: '/videos/ollie/ollie-onboarding.mp4',
    poster: '/images/ollie/onboarding-screen.png',
    image: null,
    empty: false,
    alt: 'Ollie mobile app onboarding screen',
  },
  links: {
    viewProject: null,
    github: null,
    demo: null,
  },
};

// Stack layout configurations (legacy, not used for Ollie anymore)
const stackLayouts = {
  default: {
    stackDetails: [
      'Expo Router',
      'Supabase Auth',
      'PostgreSQL',
      'Edge Functions',
      'Speech Recognition',
    ],
  },
};

// Combine base with selected layout
const ollieProject = {
  ...ollieBase,
  ...stackLayouts.default,
};

export const featuredProjects = [
  {
    id: 'HomeRentalHub',
    contentLayout: 'case-study',
    label: '01 / Full-Stack Client Build',
    title: 'HomeRentalHub',
    description:
      'I built and deployed HomeRentalHub for a NYC landlord to collect and review rental applications. Applicants complete a guided online form, and landlords can review submissions, update their status, and export applications as PDFs.',
    role: {
      title: 'What I Built',
      bullets: [
        'Built a multi-step rental application form with validation shared between the frontend and API.',
        'Designed a landlord dashboard that surfaces applications waiting for review, with status filters and a starred view.',
        'Added property assignment and PDF export, and wrote automated tests for form validation and API submission.',
      ],
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
    frame: 'laptop',
    previewLayout: 'laptop-showcase',
    previewBackdrop: 'spotlight',
    enableSlideshow: true,
    autoAdvanceInterval: 3500, // Auto-advance every 3.5 seconds
    galleryLabel: 'View App Previews',
    preview: {
      video: null,
      poster: '/images/homerentalhub/landlord-dashboard.png',
      image: '/images/homerentalhub/landlord-dashboard.png',
      alt: 'HomeRentalHub landlord dashboard',
      contentFit: 'cover',
      objectPosition: 'center top',
    },
    screenshots: [
      {
        src: '/images/homerentalhub/landlord-dashboard.png',
        caption: 'Landlord dashboard',
      },
      {
        src: '/images/homerentalhub/landlord-review.png',
        caption: 'Landlord review screen',
      },
      {
        src: '/images/homerentalhub/landlord-review2.png',
        caption: 'Application details',
      },
      {
        src: '/images/homerentalhub/applicant-form-start.png',
        caption: 'Applicant form start',
      },
      {
        src: '/images/homerentalhub/applicant-form.png',
        caption: 'Applicant form step',
      },
    ],
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
  ollieProject,
  {
    id: 'wedding-site',
    contentLayout: 'case-study',
    label: '03 / Client Build',
    title: 'Wedding Website',
    description:
      'A polished client wedding site with responsive sections for event details, travel, registry, and Q&A.',
    role: {
      title: 'What I Built',
      bullets: [
        'Responsive React sections for event details, travel, registry, and Q&A',
        'A visual style tailored to the couple\'s wedding aesthetic',
        'Polished spacing, typography, and mobile-friendly layouts',
      ],
    },
    stack: ['React', 'Tailwind CSS'],
    frame: 'laptop',
    previewLayout: 'laptop-showcase',
    previewBackdrop: 'spotlight',
    previewCaption: null,
    preview: {
      video: null,
      poster: '/images/wedding-website/landing.png',
      image: '/images/wedding-website/landing.png',
      alt: 'Wedding website landing page',
      contentFit: 'cover',
      objectPosition: 'center top',
      embed: true,
      embedWidth: 1280,
      embedHeight: 800,
    },
    links: {
      viewProject: null,
      github: null,
      demo: 'https://crystal-andrew-wedding.netlify.app/',
      demoLabel: 'View Live Site',
    },
  },
  {
    id: 'balance',
    contentLayout: 'case-study',
    label: '04 / Full-Stack Build',
    title: 'Balance',
    description:
      'A full-stack AI platform with Reflect and Focus modes, combining guided journaling, study planning, and session history into one student support experience.',
    role: {
      title: 'What I Built',
      text: 'I built Balance as a full-stack prototype that connects AI-guided reflection with academic planning. The app includes Reflect and Focus modes, saved session history, calendar tracking, and OpenAI-powered responses designed to help students turn stress or scattered notes into clearer next steps.',
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Supabase', 'OpenAI API'],
    frame: 'laptop',
    previewLayout: 'laptop-showcase',
    previewBackdrop: 'spotlight',
    galleryLabel: 'View App Previews',
    preview: {
      video: null,
      poster: '/images/balance/dashboard.png',
      image: '/images/balance/dashboard.png',
      alt: 'Balance app dashboard',
      contentFit: 'cover',
      objectPosition: 'center top',
    },
    screenshots: [
      {
        src: '/images/balance/dashboard.png',
        caption: 'Home Dashboard',
      },
      {
        src: '/images/balance/reflectmode.png',
        caption: 'Reflect Mode',
      },
      {
        src: '/images/balance/focusmode.png',
        caption: 'Focus Mode',
      },
      {
        src: '/images/balance/calendar.png',
        caption: 'Calendar View',
      },
    ],
    links: {
      viewProject: null,
      github: null,
      demo: null,
    },
  },
];

export const hasProjectLink = (url) => url != null && url !== '';

export const isProjectLinkLive = (url) => Boolean(url && url !== '#');
