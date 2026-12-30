/* eslint-disable max-len */
export interface Job {
  company: string;
  role: string;
  period: string;
  points: string[];
  tech: string;
  caseStudy?: { name: string; link: string };
}

export const JOBS: Job[] = [
  {
    company: 'Izertis',
    role: 'Desarrollador frontend',
    period: 'Agosto 2024 - Actualidad',
    points: [
      'Actualmente, en un cliente del sector seguros: nuevos desarrollos para aplicativos internos de gestión y configuración de seguros.',
      'Distintos proyectos para una empresa de logística portuaria: paneles de información en tiempo real y dispositivos de trabajo para maquinaria.',
      'Migraciones, desarrollo desde cero y mantenimiento de proyectos.',
      'Nuevos desarrollos siguiendo arquitecturas de referencia: NX Monorepos, librerías con arquitectura hexagonal y últimas versiones de Angular.',
    ],
    tech: 'Angular (16+), RxJS, Signals, standalone components, arquitectura hexagonal, service workers, i18n, JWT, OIDC / OAuth, seguridad (input sanitization, XSS), Git (gitflow)',
  },
  {
    company: 'PAV Online',
    role: 'Desarrollador frontend',
    period: 'Mayo 2023 - Agosto 2024',
    points: [
      'Desarrollo desde cero con las últimas versiones de Angular, React, Ionic y Capacitor.',
      'Panel de dashboard con WebSockets (Socket.IO) y autenticación por JWT.',
      'Web de una franquicia de pizzerías con React y Next.js con SSR.',
      'Migración de proyectos a nuevas versiones de Angular.',
      'Orientación a perfiles junior en los últimos meses.',
    ],
    tech: 'Angular 16, Ionic 7, Capacitor, RxJS, React 18, Next.js 14, React Server Components, Redux, Firebase, Google Maps, Here Maps, Captcha v3, i18n, Jasmine, Karma, Jest, Storybook, Docker, Git, GitHub Actions, Figma',
    caseStudy: { name: 'PAV Online', link: '/proyectos/pav-online' },
  },
  {
    company: 'Freelance (Plazze)',
    role: 'Desarrollador frontend',
    period: 'Agosto 2022 - Septiembre 2023',
    points: [
      'PWA que compara los precios de los mismos productos en distintos supermercados y ofrece la mejor opción.',
      'Datos obtenidos con Excel Queries y volcados, a través de un servidor, a Google Sheets, que actuaba como API REST.',
    ],
    tech: 'Angular 14, Ionic 6, Capacitor, RxJS, Firebase, Google Maps, Google Sheets',
    caseStudy: { name: 'Plazze', link: '/proyectos/plazze' },
  },
  {
    company: 'Fem Esport (Alzira)',
    role: 'Desarrollador frontend (prácticas)',
    period: 'Junio 2020 - Agosto 2020',
    points: [
      'PWA para la gestión de clientes, bonos y horarios de clases compartidas de un gimnasio.',
      'Chat dentro de la app para la comunicación entre monitores y clientes.',
      'Permisos con Angular Guards y vistas de ADMIN y ROOT para añadir clases o modificar bonos.',
      'Datos, archivos y autenticación de usuarios en la nube con Firebase.',
    ],
    tech: 'Ionic, Angular, TypeScript, Firebase',
  },
];
