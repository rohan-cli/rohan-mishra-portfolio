/**
 * Centralized application constants
 * All hardcoded values grouped by feature/component
 */

// ── APP SECTIONS & NAVIGATION ─────────────────────────────────
export const APP_SECTIONS = ['hero', 'about', 'skills', 'projects', 'contact'];

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const BRAND_NAME = 'Rohan';

// ── HERO SECTION ──────────────────────────────────────────────
export const HERO_STATS = [
  { num: '7+', label: 'Years exp.' },
  { num: '5+', label: 'Projects' },
  { num: '3+', label: 'Domains' },
];

// ── ABOUT SECTION ────────────────────────────────────────────
export const ABOUT_CARDS = [
  {
    icon: 'paint-brush',
    title: 'UI / UX Design',
    desc: 'Thoughtful interfaces focused on usability, clarity, and accessibility.',
  },
  {
    icon: 'code',
    title: 'Clean Code',
    desc: 'Well-structured, readable, and maintainable code for long-term reliability.',
  },
  {
    icon: 'bolt',
    title: 'Performance',
    desc: 'Optimized experiences designed to be smooth, fast, and efficient.',
  },
  {
    icon: 'mobile-alt',
    title: 'Responsive',
    desc: 'Adaptive layouts that work consistently across devices and screen sizes.',
  },
];

export const ABOUT_TAGS = [
  { text: 'Angular 19', class: 'tag-blue' },
  { text: 'TypeScript', class: 'tag-cyan' },
  { text: 'RxJS', class: 'tag-purple' },
  { text: 'NgRx', class: 'tag-purple' },
  { text: 'SCSS', class: '' },
  { text: 'REST APIs', class: '' },
];

// ── SKILLS SECTION ────────────────────────────────────────────
export const SKILLS = [
  {
    name: 'Angular / TypeScript',
    level: 92,
    color: 'linear-gradient(90deg,#dd0031,#ff6d6d)',
  },
  {
    name: 'HTML / CSS / SCSS',
    level: 90,
    color: 'linear-gradient(90deg,#2979ff,#00e5ff)',
  },
  { name: 'RxJS', level: 82, color: 'linear-gradient(90deg,#7c4dff,#e040fb)' },
  { name: 'NgRx', level: 80, color: 'linear-gradient(90deg,#764abc,#b39ddb)' },
  {
    name: 'Git / DevOps',
    level: 75,
    color: 'linear-gradient(90deg,#f57c00,#ffb300)',
  },
];

export const TECH_STACK = [
  { name: 'Angular', icon: 'fab fa-angular', color: '#dd0031' },
  { name: 'TypeScript', icon: 'fas fa-code', color: '#3178c6' },
  { name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26' },
  { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#2965f1' },
  { name: 'GitHub', icon: 'fab fa-github', color: 'rgba(255,255,255,0.8)' },
  { name: 'Docker', icon: 'fab fa-docker', color: '#0db7ed' },
  { name: 'Azure', icon: 'fab fa-microsoft', color: '#0078d4' },
];

// ── PROJECTS SECTION ──────────────────────────────────────────
export const PROJECTS = [
  {
    title: 'Personal Portfolio',
    desc: 'This very portfolio — Angular 19, Apple glassmorphism design, scroll-snap reveal animations, and particle canvas.',
    tags: ['Angular', 'SCSS', 'EmailJS', 'Canvas API'],
    github: 'https://github.com/rohan-cli/rohan-mishra-portfolio',
    demo: '',
    featured: true,
  },
  {
    title: 'Weather Dashboard',
    desc: 'Real-time weather app with interactive charts, 7-day forecast, and location search. Built with Angular + OpenWeather API.',
    tags: ['Angular', 'TypeScript', 'RxJS', 'Chart.js'],
    github: 'https://github.com/rohan-cli/weather-dashboard-app',
    demo: '',
    featured: false,
  },
];

// ── CONTACT SECTION ───────────────────────────────────────────
export const CONTACT_EMAIL = 'rohan.mishra488@gmail.com';
export const CONTACT_GITHUB = 'https://github.com/rohan-cli';
export const CONTACT_LINKEDIN = 'https://linkedin.com/in/rohn-mishra';
export const CONTACT_TWITTER = 'https://twitter.com/rohan';

// EmailJS Configuration (REPLACE WITH YOUR CREDENTIALS)
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_SERVICE_ID',
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
};

// Form placeholder texts
export const FORM_PLACEHOLDERS = {
  name: 'Your name',
  email: 'your.email@example.com',
  subject: 'Project idea, collaboration…',
  message: 'Tell me about your project…',
};

// Form error messages
export const FORM_ERRORS = {
  nameRequired: 'Name is required',
  emailRequired: 'Email is required',
  emailInvalid: 'Invalid email',
  messageRequired: 'Message is required',
};

// Form success/error alerts
export const FORM_MESSAGES = {
  success: "Message sent! I'll be in touch soon.",
  error: 'Something went wrong. Please email me directly.',
};
