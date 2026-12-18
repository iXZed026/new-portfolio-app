export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    keywords: string[];
  };
  a11y: {
    skipToContent: string;
    mainNavigation: string;
    menuOpen: string;
    menuClose: string;
    themeSwitch: string;
    languageSwitch: string;
    externalLink: string;
    socialProfiles: string;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
  };
  hero: {
    role: string;
    intro: string;
    ctaProjects: string;
    ctaContact: string;
    stackLabel: string;
    stack: string[];
    portraitAlt: string;
    portraitPlaceholder: string;
  };
  about: {
    heading: string;
    lede: string;
    body: string[];
    principlesHeading: string;
    principles: { title: string; text: string }[];
    linkProjects: string;
    linkSkills: string;
  };
  skills: {
    heading: string;
    intro: string;
    note: string;
  };
  projects: {
    heading: string;
    intro: string;
    live: string;
    code: string;
    codeFrontend: string;
    codeBackend: string;
    yearLabel: string;
    placeholder: string;
    more: string;
  };
  experience: {
    heading: string;
    intro: string;
    educationHeading: string;
    educationTitle: string;
    educationRole: string;
    educationText: string;
    timelineHeading: string;
    githubCta: string;
  };
  contact: {
    heading: string;
    intro: string;
    emailLabel: string;
    copy: string;
    copied: string;
    responseTime: string;
    profilesHeading: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    connectTitle: string;
    rights: string;
    builtWith: string;
    backToTop: string;
  };
}

export interface NotFoundCopy {
  title: string;
  text: string;
  cta: string;
}
