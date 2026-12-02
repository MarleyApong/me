"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.marleyapong.yourcap"

const screens = [
  { src: "/images/yourcap/screen-welcome.jpg",   label: "Bienvenue" },
  { src: "/images/yourcap/screen-register.jpg",  label: "Inscription" },
  { src: "/images/yourcap/screen-pin.jpg",       label: "Code PIN" },
  { src: "/images/yourcap/screen-dashboard.jpg", label: "Tableau de bord" },
  { src: "/images/yourcap/screen-add-debt.jpg",  label: "Ajouter une dette" },
]

const features = [
  { title: "Sécurisé",              desc: "PIN à 6 chiffres et authentification biométrique. Vos données ne quittent jamais votre appareil." },
  { title: "100 % hors ligne",      desc: "Aucun serveur, aucun compte cloud. Fonctionne sans connexion internet." },
  { title: "Prêts et emprunts",     desc: "Enregistrez qui vous doit quoi et ce que vous devez à qui, avec dates et montants." },
  { title: "Rappels intelligents",  desc: "Notifications automatiques avant les échéances. Choisissez le délai et la fréquence." },
  { title: "Import / export JSON",  desc: "Sauvegardez et restaurez vos données facilement au format JSON." },
  { title: "5 langues",             desc: "Français, anglais, espagnol, allemand et portugais. Interface entièrement traduite." },
]

const stack = "React Native, Expo, TypeScript, SQLite, Zustand et EAS Build."

export default function YourCapPage() {
  const [active, setActive] = useState(0)

  return (
    <>
      <p className="small" style={{ margin: "0 0 40px" }}>
        <Link href="/">&larr; Marley Apong</Link>
      </p>

      <header style={{ marginBottom: 40 }}>
        <p className="muted small" style={{ margin: "0 0 4px" }}>Application Android</p>
        <h1 style={{ margin: 0, fontSize: 30, fontWeight: 600, lineHeight: 1.2 }}>YourCap</h1>
        <p style={{ margin: "12px 0 0" }}>
          N&apos;oubliez plus jamais qui vous doit quoi. Gérez vos prêts et emprunts personnels en toute
          sécurité : sans internet, sans compte, sans compromis sur votre vie privée.
        </p>
        <p style={{ margin: "16px 0 0" }}>
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Télécharger sur Google Play
          </a>
          <span className="muted">{" · "}</span>
          <Link href="/yourcap/privacy">Politique de confidentialité</Link>
        </p>
      </header>

      <section aria-labelledby="apercu-title" style={{ marginTop: 0 }}>
        <h2 id="apercu-title">Aperçu</h2>
        <figure style={{ margin: "0 0 20px" }}>
          <Image
            src={screens[active].src}
            alt={`Écran ${screens[active].label}`}
            width={220}
            height={473}
            style={{ width: 220, height: "auto", border: "1px solid var(--line)" }}
            priority
          />
          <figcaption className="muted small" style={{ marginTop: 8 }}>
            {screens[active].label}
          </figcaption>
        </figure>
        <ul
          aria-label="Choisir un écran"
          style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "4px 18px" }}
        >
          {screens.map((s, i) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                style={{
                  font: "inherit",
                  fontSize: 16,
                  padding: "10px 0",
                  background: "none",
                  border: 0,
                  cursor: "pointer",
                  color: active === i ? "var(--ink)" : "var(--link)",
                  textDecoration: active === i ? "none" : "underline",
                  textUnderlineOffset: 3,
                  fontWeight: active === i ? 600 : 400,
                }}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fonctions-title">
        <h2 id="fonctions-title">Fonctionnalités</h2>
        <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          {features.map((f) => (
            <div key={f.title}>
              <dt style={{ fontWeight: 600 }}>{f.title}</dt>
              <dd style={{ margin: 0 }}>{f.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="stack-title">
        <h2 id="stack-title">Stack technique</h2>
        <p style={{ margin: 0 }}>{stack}</p>
      </section>

      <footer className="footer">
        <p>
          YourCap est un projet personnel de <Link href="/">Marley Apong</Link>.
        </p>
      </footer>
    </>
  )
}
