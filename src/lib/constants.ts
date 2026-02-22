/** Section count and scroll layout — one section visible at a time */
export const SECTION_HEIGHT = 1400;
export const TOTAL_SECTIONS = 7;
export const SCROLL_HEIGHT = SECTION_HEIGHT * TOTAL_SECTIONS;

/** Camera curve waypoints (gentle curved path). Each is [x, y, z]. */
export const CAMERA_CURVE_POINTS: [number, number, number][] = [
  [0, 0, 8],           // 0 Intro
  [1.2, 0.15, -32],   // 1 About
  [-0.9, 0.12, -72],  // 2 Skills
  [0.6, 0, -112],     // 3 Projects
  [0, 0.05, -152],    // 4 Education
  [-0.5, 0.08, -192], // 5 Experience
  [0, 0, -232],       // 6 Contact
];

/** Section content positions [x, y, z] — aligned with camera path, spaced for single visibility */
export const SECTION_POSITIONS: [number, number, number][] = [
  [0, 0, 0],      // Intro
  [1.2, 0.15, -38],   // About
  [-0.9, 0.12, -78],  // Skills
  [0.6, 0, -118],     // Projects
  [0, 0.05, -158],    // Education
  [-0.5, 0.08, -198], // Experience
  [0, 0, -238],       // Contact
];

export const SECTIONS = [
  { id: 'intro', label: 'Intro', short: '01' },
  { id: 'about', label: 'About', short: '02' },
  { id: 'skills', label: 'Skills', short: '03' },
  { id: 'projects', label: 'Projects', short: '04' },
  { id: 'education', label: 'Education', short: '05' },
  { id: 'experience', label: 'Experience', short: '06' },
  { id: 'contact', label: 'Contact', short: '07' },
] as const;
