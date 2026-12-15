const BASE = import.meta.env.BASE_URL;

// 1. HERO BIO & LINKS (Used by HomePage, AllProjectsPage sidebar, and TopNav)
export const PROFILE = {
  docId: 'LH-SPEC-2026',
  revision: 'REV 4.0',
  name: 'LENKA (YOU-HAN) HUANG',
  tagline: 'BSc Aerospace Engineering @ TU Delft',
  location: 'Delft, NL',
  status: 'ACTIVE // FLIGHT MODEL ASSEMBLY',
  intro:
    'Hi! I am an Aerospace Engineering student at TU Delft who enjoys working in interdisciplinary fields alongside a diverse, fast-paced engineering team. I am currently busy in Da Vinci Satellite, and I am excited to explore possibilities of combining embedded systems, algorithms, aerospace, and robotics!',
  links: {
    cv: `${BASE}public/CV_Public.pdf`,
    linkedin: 'https://www.linkedin.com/in/lenka-huang-0bb3a5393',
    github: 'https://github.com/lenkayhh',
  },
};

export const HONOURS = [
  {
    year: '2025–2026',
    award: 'Benelux Algorithmic Programming Contest (BAPC) Preliminaries',
    issuer: 'TU Delft / BAPC Preliminaries',
    detail: 'Ranked 39th / 153 Benelux teams (2026) and 9th / 32 teams in the Delft Freshmen Programming Contest.',
  },
  {
    year: '2023–2025',
    award: 'European Girls\' Olympiad in Informatics (EGOI) — Honourable Mention (2025)',
    issuer: 'European Girls\' Olympiad in Informatics',
    detail: 'Represented the Netherlands in Sweden (2023), NL (2024), and Germany (2025) among 200+ competitors from 60 countries.',
  },
  {
    year: '2025',
    award: 'Dutch Informatics Olympiad (NIO) — 6th Place National Finalist',
    issuer: 'Stichting Nederlandse Informatica Olympiade',
    detail: 'Ranked 6th overall nationally in 2025, top female competitor in 2025, and top 4 female competitor in the Netherlands from 2023 to 2025.',
  },
  {
    year: '2024',
    award: 'Wu-Chien Shiung Memorial Award (Scholarship Recipient)',
    issuer: 'Wu-Chien Shiung Science Camp, Taiwan',
    detail: 'Attended highly selective science camp in Taiwan, followed lectures on various fields in natural sciences and engaged in scientific discussions with professors. Awarded financial scholarship for female students in great engagement and demonstrating high potential.',
  },
];

export const ARCHIVE_LEDGER = [
  {
    year: '2025/present',
    title: 'VSV Leonardo da Vinci — Script Committee',
    domain: '#LEADERSHIP',
    context: 'TU Delft Aerospace Faculty Society, \'VSV\' Leonardo da Vinci',
    outcome: 'Maintaining Laravel/PHP for TU Delft Aerospace Student Association (VSV) website',
  },
  {
    year: '2025/26',
    title: 'VSV Leonardo da Vinci — Educational Committees',
    domain: '#LEADERSHIP',
    context: 'TU Delft Aerospace Faculty Society, \'VSV\' Leonardo da Vinci',
    outcome: 'Secretary of Education Committee under VSV Leonardo da Vinci. Organised Parent\'s Day for aerospace parents to experience studying aerospace for a day.',
  },
  {
    year: '2026',
    title: 'UCook, Solution to choosing what to eat amidst scrolling fatigue',
    domain: '#SOFTWARE',
    context: 'Hack4Her 2026, Uber Challenge',
    outcome: 'A game-like kitchen interface, for users to mix interested ingredients. The system to recommends possible food choices via two-eliminate-one system.',
  },
  {
    year: '2026',
    title: 'Airbus Fly Your Idea Challenge (archived)',
    domain: '#AEROSPACE',
    context: 'Aerospace Design Challenge',
    outcome: 'Early-stage aviation project proposal on aircraft communication systems and its security.',
  },
  {
    year: '2025',
    title: 'Investigating atmospheric composition of exoplanets through transmission spectroscopy',
    domain: '#RESEARCH',
    context: 'Independent Research project - IB Diploma Programme, Extended Essay',
    outcome: 'Comparing simplified atmospheric simulation using TauREx with James Webb Space Telescope’s data for WASP-39b',
  },
  {
    year: '2025',
    title: 'Modelling the surface area of an A350 fuselage',
    domain: '#RESEARCH',
    context: 'Independent Math Research Paper - IB Diploma Programme, Math Internal Assessment',
    outcome: 'Extracted datapoints of fuselage curvature from Airbus A350 blueprint image files. Fitted polynomial lines of best fit through the curvature, and rotating the polynomial functions about an axis to obtain the surface area through numerical integration. ',
  },
  {
    year: '2023/24',
    title: 'TU Delft Pre-University Honours Programme',
    domain: '#BUILD',
    context: 'Extra STEM coursework for high-school students',
    outcome: 'Went through one engineering design cycle for a arm prosthetics prototype. Selected to follow on-site robotics track, programming MIRTE robots to follow lines and sweep away obstacles.',
  },
  {
    year: '2024',
    title: 'Dutch Physics Olympiad (Natuurkunde Olympiade)',
    domain: '#COMPETITION',
    context: 'National Competition',
    outcome: 'Scored in top 10% nationwide',
  },
  {
    year: '2024',
    title: 'Constantijn Sinfonietta',
    domain: '#CREATIVE',
    context: 'Violinist, Huygens Festival 2024',
    outcome: 'Performed Tchaikovsky’s 5th Symphony with European youth orchestra in a three-day project',
  },
  {
    year: '2023',
    title: 'MIT 16.00x Introduction to Aerospace Engineering',
    domain: '#AEROSPACE',
    context: 'Independent Online Coursework',
    outcome: 'Completed lectures on introducing launch vehicles, orbital mechanics, life support systems for spaceflight',
  },
  {
    year: '2022',
    title: 'CS50x Introduction to Artificial Intelligence',
    domain: '#SOFTWARE',
    context: 'Independent Online Coursework',
    outcome: 'Completed lectures and assignments on logic theory, basic graph theory, probability, and basic image classification.',
  },
];

export const EDUCATION = [
  {
    period: '2025 — 2028 (Expected)',
    degree: 'BSc Aerospace Engineering',
    institution: 'Delft University of Technology (TU Delft)',
    detail: 'Coursework in Engineering Calculus and Linear Algebra, Structural Mechanics, Aerodynamics, Systems Engineering',
  },
  {
    period: '2023 — 2025',
    degree: 'International Baccalaureate (IB) Diploma',
    institution: 'Het Rijnlands Lyceum Oegstgeest',
    detail: 'HL Physics, Mathematics AA, Chemistry, French B; Extended Essay in Physics, on Exoplanet Transmission Spectroscopy',
  },
];

export const SKILLS = [
  {
    category: 'SOFTWARE & EMBEDDED',
    items: ['C++', 'Python', 'Git', 'JS/HTML/CSS', 'PHP/Laravel', 'Arduino/ESP32/Raspberry Pi', 'I2C / UART / Serial', 'LaTeX'],
  },
  {
    category: 'CAD, MANUFACTURING',
    items: ['OnShape / 3DExperience CATIA', 'Laser Cutting', '3D Printing', 'SMD Reflow Soldering'],
  },
  {
    category: 'SPOKEN LANGUAGES',
    items: ['English (Fluent)', 'Mandarin Chinese (Native)', 'Dutch (Conversational / B1–B2)', 'French (DELF B2, obtained in 2025)'],
  },
];