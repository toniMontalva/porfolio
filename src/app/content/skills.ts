export interface Skill {
  name: string;
  where: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'En empresa',
    skills: [
      { name: 'Angular y RxJS', where: 'Izertis (Angular 16+), PAV Online (Angular 16)' },
      { name: 'Signals, standalone components y service workers', where: 'Izertis' },
      { name: 'NX Monorepos y arquitectura hexagonal', where: 'Izertis' },
      { name: 'OIDC / OAuth, input sanitization y XSS', where: 'Izertis' },
      { name: 'JWT, i18n y Git', where: 'Izertis, PAV Online' },
      { name: 'Ionic y Capacitor', where: 'PAV Online (Ionic 7), Fem Esport (Ionic)' },
      { name: 'Plugins nativos en Swift y Java', where: 'PAV Online' },
      { name: 'React 18, Next.js 14 y Redux', where: 'PAV Online, con SSR y React Server Components' },
      { name: 'Jasmine, Karma y Jest', where: 'PAV Online' },
      { name: 'WebSockets, Google Maps y Here Maps', where: 'PAV Online' },
      { name: 'Docker, GitHub Actions, Storybook y Figma', where: 'PAV Online' },
    ],
  },
  {
    title: 'En proyecto freelance',
    skills: [
      { name: 'Angular 14, Ionic 6 y Capacitor', where: 'Plazze' },
      { name: 'Firebase', where: 'Plazze, también en Fem Esport y PAV Online' },
      { name: 'Google Maps y Geolocation', where: 'Plazze' },
      { name: 'Animaciones con @keyframes y Renderer2', where: 'Plazze' },
    ],
  },
  {
    title: 'En formación',
    skills: [
      { name: 'C#, WinForms y Entity Framework', where: 'CFGS DAM' },
      { name: 'React Native y MySQL', where: 'CFGS DAM' },
      { name: 'Python, TensorFlow, PyTorch y scikit-learn', where: 'Especialización en IA y Big Data' },
    ],
  },
  {
    title: 'Maquetación web',
    skills: [
      {
        name: 'HTML, CSS, Sass, Bootstrap, Tailwind y Angular Material',
        where: 'Diseño responsive con flexbox y media queries, y variables Sass',
      },
    ],
  },
];
