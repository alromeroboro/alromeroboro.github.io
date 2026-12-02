export const en = {
  // Document
  'meta.title': 'Portfolio',

  // Navigation
  'nav.projects': 'PROJECTS',
  'nav.about': 'ABOUT',
  'nav.experience': 'EXPERIENCE',
  'nav.skills': 'SKILLS',
  'nav.contact': 'CONTACT',
  'nav.top': 'TOP',

  // Header
  'header.location': 'MADRID',

  // Hero
  'hero.name': 'ALBERTO ROMERO',
  'hero.role': 'FRONTEND DEVELOPER // WEB ARCHITECT',
  'hero.welcome': '// WELCOME TO MY PORTFOLIO',
  'hero.cta': '>> GET IN TOUCH',

  // Status panel (top-left HUD)
  'status.visual': 'VISUAL: ONLINE',
  'status.active': 'STATUS: ACTIVE',

  // Footer
  'footer.ready': '// 1337-READY',
  'footer.protocol': 'PROTOCOL 47.3',
  'footer.security': 'SECURITY: STABLE',
  'footer.comp': 'COMP: 100%',
  'footer.rights': 'ALL RIGHTS RESERVED',

  // Section headings (single-page scroll sections)
  'sections.about': '// ABOUT ME',
  'sections.experience': '// EXPERIENCE',
  'sections.projects': '// PROJECTS',
  'sections.skills': '// SKILLS',
  'sections.contact': '// CONTACT',

  // Skills categories (keys match src/data/skills.ts)
  'skills.frontend': 'FRONTEND',
  'skills.backend': 'BACKEND',
  'skills.databases': 'DATABASES',
  'skills.ai': 'AI TOOLS',
  'skills.other': 'OTHER TOOLS',

  // About section
  'about.title': 'FRONTEND DEVELOPER',
  'about.bio1': "I've been building web applications for over 15 years, from interfaces to full systems that work and scale.",
  'about.bio2': 'Although my specialty is frontend with React, I have always worked on the backend too — giving me a holistic view of development and the ability to understand the product beyond the code. I like building clean, accessible, well-crafted interfaces, while also making the technical decisions that make everything fit together.',
  'about.bio3': 'I enjoy tackling complex problems, working on products that evolve and improve over time, and constantly learning along the way.',
  'about.subject': 'SUBJECT',
  'about.status': 'STATUS: ACTIVE',
  'about.downloadResume': 'DOWNLOAD RESUME',
  'about.photoAlt': 'Photo of Alberto Romero',
  'about.logoAlt': 'Alberto Romero logo',

  // Experience section
  'experience.projects': 'PROJECTS',

  // Projects section
  'projects.viewLive': 'VIEW LIVE >>',

  // Contact section
  'contact.connect': 'CONNECT',
  'contact.send': 'SEND',
  'contact.linkGithub': 'LINK: GITHUB',
  'contact.linkLinkedin': 'LINK: LINKEDIN',
  'contact.status': 'STATUS: AVAILABLE',

  // 404 page
  'notFound.badge': 'ERROR · SIGNAL LOST',
  'notFound.title': 'SECTOR NOT FOUND',
  'notFound.body1': 'THE NODE YOU REQUESTED DOES NOT EXIST',
  'notFound.body2': 'OR HAS BEEN MOVED TO ANOTHER SECTOR.',
  'notFound.cta': 'RETURN TO BASE',
  'notFound.node': 'NODE: NULL',
  'notFound.reroute': 'REROUTE RECOMMENDED',
} as const;

export type TranslationKey = keyof typeof en;
