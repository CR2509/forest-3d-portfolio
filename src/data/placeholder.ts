export const intro = {
  title: 'Folio',
  scrollCta: 'Scroll to Explore',
  projectsCta: 'Click to View Projects',
};

export const about = {
  title: 'About',
  body: `I'm a creative developer focused on building immersive digital experiences. This portfolio takes you through a calm journey — crafted with Next.js, React Three Fiber, and GSAP for a cinematic feel.`,
};

/** Three categories only: Technical, Non-Technical, Communication */
export const skillsCategories = [
  {
    id: 'technical',
    label: 'Technical',
    subSkills: ['TypeScript', 'React', 'Next.js', 'Three.js', 'Node.js', 'WebGL', 'GSAP', 'Tailwind'],
  },
  {
    id: 'non-technical',
    label: 'Non-Technical',
    subSkills: ['Problem Solving', 'Research', 'Documentation', 'Design Systems', 'Agile', 'Project Planning'],
  },
  {
    id: 'communication',
    label: 'Communication',
    subSkills: ['Technical Writing', 'Presentations', 'Cross-team Collaboration', 'Stakeholder Updates', 'Mentoring'],
  },
];

export const projects = [
  { id: '1', title: 'Cinematic Portfolio', description: '3D forest portfolio with scroll-driven camera and holographic panels.', tags: ['Next.js', 'R3F', 'GSAP'], link: '#' },
  { id: '2', title: 'Immersive Dashboard', description: 'Real-time data visualization in an immersive 3D environment.', tags: ['React', 'Three.js'], link: '#' },
  { id: '3', title: 'AR Product Configurator', description: 'Web-based AR experience for product customization.', tags: ['WebXR', 'React'], link: '#' },
  { id: '4', title: 'Motion Design System', description: 'Component library with coordinated animations.', tags: ['GSAP', 'Design'], link: '#' },
  { id: '5', title: 'Procedural Terrain', description: 'Infinite procedural terrain with LOD.', tags: ['WebGL', 'Shaders'], link: '#' },
];

export const education = [
  { title: 'B.S. Computer Science', org: 'University Name', year: '2018–2022' },
  { title: 'Web Development Bootcamp', org: 'Online', year: '2020' },
];

export const experience = [
  { title: 'Senior Frontend Developer', org: 'Tech Co', year: '2022–Present' },
  { title: 'Frontend Developer', org: 'Startup Inc', year: '2020–2022' },
  { title: 'Junior Developer', org: 'Agency', year: '2019–2020' },
];

export const contact = {
  email: 'hello@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
};
