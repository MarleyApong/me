export type Lang = "fr" | "en";

export interface Project {
  name: string;
  href: string;
  label: string;
  icon: string;
  /** Taille affichée de l'icône [largeur, hauteur], 18x18 par défaut */
  iconSize?: readonly [number, number];
  desc: string;
}

export interface Tool {
  name: string;
  href: string;
  note: string;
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
    theme: { label: "Thème :", auto: "Auto", light: "Clair", dark: "Sombre" },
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
        ", à Douala, sur des produits utilisés par des institutions financières d'Afrique centrale, comme le core banking, l'internet banking et la finance islamique. J'y suis aussi lead sur certains projets, et je participe au déploiement et à la sécurité des applications. Je reste ouvert à de nouveaux projets, en freelance ou à distance.",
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
        iconSize: [67, 24],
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
    tools: [
      { name: "TypeScript", href: "https://www.typescriptlang.org", note: "Ma règle de base, sur le front comme sur le back" },
      { name: "React", href: "https://react.dev", note: "La base de toutes mes interfaces web" },
      { name: "Next.js", href: "https://nextjs.org", note: "Mon framework par défaut pour le web, ce site compris" },
      { name: "React Native", href: "https://reactnative.dev", note: "Avec Expo, pour mes applications mobiles comme YourCap" },
      { name: "Tailwind CSS", href: "https://tailwindcss.com", note: "Pour styler vite sans quitter le composant" },
      { name: "NestJS", href: "https://nestjs.com", note: "Mon choix pour les API qui doivent durer" },
      { name: "Spring Boot", href: "https://spring.io/projects/spring-boot", note: "Quand le projet demande du Java côté serveur" },
      { name: "PostgreSQL", href: "https://www.postgresql.org", note: "Ma base de données par défaut" },
      { name: "Prisma", href: "https://www.prisma.io", note: "Un ORM typé qui va bien avec TypeScript" },
      { name: "Docker", href: "https://www.docker.com", note: "Pour que tout tourne pareil en local et en production" },
      { name: "Coolify", href: "https://coolify.io", note: "Pour déployer sur mes VPS sans me compliquer la vie" },
      { name: "Pandas", href: "https://pandas.pydata.org", note: "Avec Python, pour explorer, nettoyer et analyser les données" },
    ] as Tool[],
    toolsMore:
      "Selon les projets : Express, FastAPI, MySQL, SQL Server, Jenkins et Nginx. Pour l'hébergement : AWS, Contabo, Vercel et des VPS sous Linux. Côté données : NumPy, Matplotlib et SQL.",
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
    theme: { label: "Theme:", auto: "Auto", light: "Light", dark: "Dark" },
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
        " in Douala, on products used by financial institutions across Central Africa, such as core banking, internet banking and Islamic finance. I also lead some projects, and I take part in deploying and securing the applications. I am still open to new projects, freelance or remote.",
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
        iconSize: [67, 24],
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
    tools: [
      { name: "TypeScript", href: "https://www.typescriptlang.org", note: "My baseline rule, on the front end and the back end" },
      { name: "React", href: "https://react.dev", note: "The foundation of every web interface I build" },
      { name: "Next.js", href: "https://nextjs.org", note: "My default framework for the web, this site included" },
      { name: "React Native", href: "https://reactnative.dev", note: "With Expo, for my mobile apps like YourCap" },
      { name: "Tailwind CSS", href: "https://tailwindcss.com", note: "To style quickly without leaving the component" },
      { name: "NestJS", href: "https://nestjs.com", note: "My pick for APIs that need to last" },
      { name: "Spring Boot", href: "https://spring.io/projects/spring-boot", note: "When a project calls for Java on the server" },
      { name: "PostgreSQL", href: "https://www.postgresql.org", note: "My default database" },
      { name: "Prisma", href: "https://www.prisma.io", note: "A typed ORM that fits TypeScript well" },
      { name: "Docker", href: "https://www.docker.com", note: "So everything runs the same locally and in production" },
      { name: "Coolify", href: "https://coolify.io", note: "To deploy on my VPS without the hassle" },
      { name: "Pandas", href: "https://pandas.pydata.org", note: "With Python, to explore, clean and analyse data" },
    ] as Tool[],
    toolsMore:
      "Depending on the project: Express, FastAPI, MySQL, SQL Server, Jenkins and Nginx. Hosting: AWS, Contabo, Vercel and Linux VPS. On the data side: NumPy, Matplotlib and SQL.",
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
