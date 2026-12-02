import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Politique de confidentialité | YourCap",
  description: "Politique de confidentialité de l'application YourCap.",
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: "1. Collecte de données",
    body: "YourCap ne collecte aucune donnée personnelle. L'application fonctionne entièrement hors ligne. Aucune information n'est envoyée à des serveurs externes.",
  },
  {
    title: "2. Stockage des données",
    body: "Toutes vos données (dettes, contacts, paramètres) sont stockées uniquement sur votre appareil, dans une base de données locale sécurisée. Vous en êtes le seul propriétaire.",
  },
  {
    title: "3. Authentification",
    body: "L'accès à l'application est protégé par un code PIN et/ou la biométrie de votre appareil. Ces données d'authentification ne quittent jamais votre téléphone.",
  },
  {
    title: "4. Notifications",
    body: "YourCap peut envoyer des notifications locales (rappels d'échéances). Ces notifications sont générées localement et ne passent par aucun service tiers.",
  },
  {
    title: "5. Partage de données",
    body: "Nous ne partageons aucune donnée avec des tiers, des annonceurs ou des partenaires.",
  },
  {
    title: "6. Suppression des données",
    body: "Vous pouvez supprimer toutes vos données à tout moment via l'option « Supprimer mon compte » dans les paramètres, ou en désinstallant l'application.",
  },
]

export default function YourCapPrivacyPage() {
  return (
    <>
      <p className="small" style={{ margin: "0 0 40px" }}>
        <Link href="/yourcap">&larr; YourCap</Link>
      </p>

      <header style={{ marginBottom: 40 }}>
        <p className="muted small" style={{ margin: "0 0 4px" }}>YourCap</p>
        <h1 style={{ margin: 0, fontSize: 30, fontWeight: 600, lineHeight: 1.2 }}>
          Politique de confidentialité
        </h1>
        <p className="muted small" style={{ margin: "8px 0 0" }}>
          Dernière mise à jour : 17 avril 2026
        </p>
      </header>

      {sections.map((s) => (
        <section key={s.title} style={{ marginTop: 36 }}>
          <h2 style={{ fontSize: 19, marginBottom: 8 }}>{s.title}</h2>
          <p style={{ margin: 0 }}>{s.body}</p>
        </section>
      ))}

      <section style={{ marginTop: 36 }}>
        <h2 style={{ fontSize: 19, marginBottom: 8 }}>7. Contact</h2>
        <p style={{ margin: 0 }}>
          Pour toute question concernant cette politique :{" "}
          <a href="mailto:marlexapong90@gmail.com">marlexapong90@gmail.com</a>
        </p>
      </section>

      <footer className="footer">
        <p>
          <Link href="/yourcap">Retour à YourCap</Link>
        </p>
      </footer>
    </>
  )
}
