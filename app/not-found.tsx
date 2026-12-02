import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1 style={{ margin: "0 0 12px", fontSize: 30, fontWeight: 600, lineHeight: 1.2 }}>
        Page introuvable
      </h1>
      <p style={{ margin: "0 0 4px" }}>
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <p className="muted" lang="en" style={{ margin: "0 0 24px" }}>
        The page you are looking for does not exist or has moved.
      </p>
      <p style={{ margin: 0 }}>
        <Link href="/">&larr; Retour à l&apos;accueil</Link>
      </p>
    </main>
  );
}
