export type Lang = "fr" | "en";

export interface Project {
  name: string;
  href: string;
  label: string;
  icon: string;
  desc: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  org?: string;
  href?: string;
}

const LINKS = {
  email: "marlexapong90@gmail.com",
  github: "https://github.com/MarleyApong",
  linkedin: "https://cm.linkedin.com/in/marley-apong-228550257",
  youtube: "https://www.youtube.com/@amatutoriel",
  betterPlanning: "https://betterplanning.net",
  allHeights: "https://allhcorp.com",
} as const;

export { LINKS };

export const CONTENT = {
  fr: {
    switchLabel: "English",
    switchLang: "en",
    name: "Marley Apong",
    tagline: "Développeur fullstack et data analyst, à Douala.",
    portraitAlt: "Portrait de Marley Apong",
    nav: [
      { id: "projets", label: "Projets" },
      { id: "experience", label: "Expérience" },
      { id: "formation", label: "Formation" },
      { id: "outils", label: "Outils" },
      { id: "contact", label: "Contact" },
    ],
    intro: [
      "Bonjour. Je m'appelle Marley et je construis des applications web et mobiles depuis plus de quatre ans. Je travaille sur toute la chaîne : l'interface en React et Next.js, le serveur en NestJS ou Express, puis la mise en production avec Docker et une CI/CD.",
      "Je suis aussi diplômé d'un Master 2 en data science et analyse de données. J'aime autant construire les outils que comprendre ce que disent les chiffres qu'ils produisent.",
    ],
    current: {
      before: "Depuis avril 2023, je travaille chez ",
      link: "Better Planning",
      after:
        ", à Douala, sur des produits utilisés par des institutions financières d'Afrique centrale. Je reste ouvert à de nouveaux projets, en freelance ou à distance.",
    },
    motto: {
      before: "Ma règle de travail tient en une phrase : ",
      quote: "do it once, do it right, do it with TypeScript.",
    },
    projectsTitle: "Projets",
    projects: [
      {
        name: "GBPAY",
        href: "https://gbpayme.com",
        label: "gbpayme.com",
        icon: "/images/projects/gbpay.png",
        desc: "Plateforme de paiement pour les microfinances, fintechs et réseaux d'agents de la zone CEMAC. Je travaille sur l'interface en Next.js, TypeScript et shadcn/ui.",
      },
      {
        name: "BetaSMS",
        href: "https://betasms.io",
        label: "betasms.io",
        icon: "/images/projects/betasms.png",
        desc: "Envoi de SMS en masse et par API pour les entreprises au Cameroun : campagnes programmées, suivi en temps réel, modèles de messages, webhooks. J'ai réalisé seul le site internet et développé l'application en équipe.",
      },
      {
        name: "Better Planning",
        href: LINKS.betterPlanning,
        label: "betterplanning.net",
        icon: "/images/projects/betterplanning.png",
        desc: "Le site de Better Planning, éditeur de logiciels bancaires pour la microfinance en Afrique centrale et de l'Ouest. Je l'ai conçu et développé seul.",
      },
      {
        name: "YourCap",
        href: "/yourcap",
        label: "application Android",
        icon: "/images/projects/yourcap.png",
        desc: "Application mobile de suivi des dettes, publiée sur le Play Store. React Native, Expo et SQLite, entièrement hors ligne. Projet personnel.",
      },
    ] as Project[],
    privateNote: "Mes autres projets sont privés. J'en parle volontiers de vive voix.",
    experienceTitle: "Expérience",
    experience: [
      { period: "Avril 2023 à aujourd'hui", title: "Développeur", org: "Better Planning Ltd., Douala", href: LINKS.betterPlanning },
      { period: "Avril 2022 à mars 2023", title: "Développeur fullstack JavaScript", org: "All Heights Corporation", href: LINKS.allHeights },
    ] as TimelineItem[],
    educationTitle: "Formation",
    education: [
      { period: "2024 à 2026", title: "Master 2 en data science et analyse de données", org: "IUT de l'Université de Douala" },
      { period: "2023 à 2024", title: "Licence en génie logiciel", org: "IUT de l'Université de Douala" },
      { period: "2021 à 2023", title: "BTS en génie logiciel", org: "Institut Universitaire du Golfe de Guinée (IUG), Douala" },
    ] as TimelineItem[],
    languages: "Langues : français (langue maternelle), anglais (bon niveau écrit, oral fonctionnel).",
    toolsTitle: "Outils",
    tools:
      "Au quotidien : TypeScript, React, Next.js, Tailwind, NestJS, Express, PostgreSQL, Prisma, Docker et Git. Selon les projets : React Native, FastAPI, MySQL, SQL Server, Jenkins, Nginx. Pour l'hébergement : AWS, Contabo, Coolify, Vercel et des VPS sous Linux. Côté données : Python, Pandas, NumPy, Matplotlib et SQL pour explorer, nettoyer et analyser.",
    contactTitle: "Contact",
    contactMail: {
      before: "Le plus simple est de m'écrire à ",
      after: ". Je réponds en général sous 48 heures.",
    },
    contactElsewhere: {
      before: "Vous pouvez aussi me trouver sur ",
      and: " et ",
      after: ", où je publie des tutoriels.",
    },
    updated: "Mis à jour en décembre 2026.",
  },

  en: {
    switchLabel: "Français",
    switchLang: "fr",
    name: "Marley Apong",
    tagline: "Fullstack developer and data analyst, based in Douala.",
    portraitAlt: "Portrait of Marley Apong",
    nav: [
      { id: "projets", label: "Work" },
      { id: "experience", label: "Experience" },
      { id: "formation", label: "Education" },
      { id: "outils", label: "Tools" },
      { id: "contact", label: "Contact" },
    ],
    intro: [
      "Hello. My name is Marley and I have been building web and mobile applications for more than four years. I work across the whole chain: the interface with React and Next.js, the server with NestJS or Express, then shipping to production with Docker and CI/CD.",
      "I also hold a Master's degree in data science and data analysis. I enjoy building tools as much as understanding what the numbers they produce are saying.",
    ],
    current: {
      before: "Since April 2023, I have been working at ",
      link: "Better Planning",
      after:
        " in Douala, on products used by financial institutions across Central Africa. I am still open to new projects, freelance or remote.",
    },
    motto: {
      before: "My working rule fits in one sentence: ",
      quote: "do it once, do it right, do it with TypeScript.",
    },
    projectsTitle: "Work",
    projects: [
      {
        name: "GBPAY",
        href: "https://gbpayme.com",
        label: "gbpayme.com",
        icon: "/images/projects/gbpay.png",
        desc: "Payment platform for microfinance institutions, fintechs and agent networks in the CEMAC region. I work on the interface with Next.js, TypeScript and shadcn/ui.",
      },
      {
        name: "BetaSMS",
        href: "https://betasms.io",
        label: "betasms.io",
        icon: "/images/projects/betasms.png",
        desc: "Bulk and API SMS delivery for businesses in Cameroon: scheduled campaigns, real-time tracking, message templates, webhooks. I built the website on my own and developed the application with the team.",
      },
      {
        name: "Better Planning",
        href: LINKS.betterPlanning,
        label: "betterplanning.net",
        icon: "/images/projects/betterplanning.png",
        desc: "The website of Better Planning, a banking software company serving microfinance in Central and West Africa. I designed and built it on my own.",
      },
      {
        name: "YourCap",
        href: "/yourcap",
        label: "Android app",
        icon: "/images/projects/yourcap.png",
        desc: "Mobile debt-tracking app, published on the Play Store. React Native, Expo and SQLite, fully offline. Personal project.",
      },
    ] as Project[],
    privateNote: "My other projects are private. I am happy to talk about them in person.",
    experienceTitle: "Experience",
    experience: [
      { period: "April 2023 to present", title: "Developer", org: "Better Planning Ltd., Douala", href: LINKS.betterPlanning },
      { period: "April 2022 to March 2023", title: "Fullstack JavaScript developer", org: "All Heights Corporation", href: LINKS.allHeights },
    ] as TimelineItem[],
    educationTitle: "Education",
    education: [
      { period: "2024 to 2026", title: "Master's degree in data science and data analysis", org: "IUT, University of Douala" },
      { period: "2023 to 2024", title: "Bachelor's degree in software engineering", org: "IUT, University of Douala" },
      { period: "2021 to 2023", title: "BTS (two-year diploma) in software engineering", org: "Institut Universitaire du Golfe de Guinée (IUG), Douala" },
    ] as TimelineItem[],
    languages: "Languages: French (native), English (strong written, functional spoken).",
    toolsTitle: "Tools",
    tools:
      "Daily: TypeScript, React, Next.js, Tailwind, NestJS, Express, PostgreSQL, Prisma, Docker and Git. Depending on the project: React Native, FastAPI, MySQL, SQL Server, Jenkins, Nginx. Hosting: AWS, Contabo, Coolify, Vercel and Linux VPS. On the data side: Python, Pandas, NumPy, Matplotlib and SQL to explore, clean and analyse.",
    contactTitle: "Contact",
    contactMail: {
      before: "The easiest way is to write to me at ",
      after: ". I usually reply within 48 hours.",
    },
    contactElsewhere: {
      before: "You can also find me on ",
      and: " and ",
      after: ", where I publish tutorials.",
    },
    updated: "Last updated December 2026.",
  },
} as const;
