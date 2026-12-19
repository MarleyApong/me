import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistPixelSquare } from "geist/font/pixel/square";
import "./globals.css";
import SwRegister from "./components/sw-register";

const THEME_SCRIPT = `try{var t=localStorage.getItem("mlya.theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

const siteUrl = "https://mlya.me";
const title = "Marley Apong | Développeur fullstack et data analyst";
const description =
  "Marley Apong, développeur fullstack JavaScript / TypeScript et data analyst à Douala. Applications web et mobiles, de l'interface au déploiement.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  manifest: "/manifest.json",
  keywords: [
    "Développeur fullstack",
    "Data analyst",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "NestJS",
    "Douala",
    "Cameroun",
    "ASSOH APONG MARLEY WALTER",
  ],
  authors: [{ name: "ASSOH APONG MARLEY WALTER", url: siteUrl }],
  creator: "ASSOH APONG MARLEY WALTER",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: siteUrl,
    title,
    description,
    siteName: "Marley Apong",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Marley Apong, développeur fullstack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcf9" },
    { media: "(prefers-color-scheme: dark)", color: "#14161c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistPixelSquare.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Pose le thème avant l'affichage pour éviter un flash clair en mode sombre */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        <SwRegister />
      </body>
    </html>
  );
}
