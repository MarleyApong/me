"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { CONTENT, LINKS, type Lang, type TimelineItem } from "../lib/content";

const STORAGE_KEY = "mlya.lang";

// Langue choisie, gardée dans localStorage. Le rendu serveur est toujours en français.
const langListeners = new Set<() => void>();

function subscribeLang(listener: () => void) {
  langListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    langListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readLang(): Lang {
  return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr";
}

function writeLang(lang: Lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  langListeners.forEach((listener) => listener());
}

function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ul className="timeline">
      {items.map((item) => (
        <li key={item.period + item.title}>
          <span className="period">{item.period}</span>
          <span className="what">
            {item.title}
            {item.org && (
              <>
                {", "}
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.org}
                  </a>
                ) : (
                  item.org
                )}
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const lang = useSyncExternalStore(subscribeLang, readLang, (): Lang => "fr");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = CONTENT[lang];

  const switchLang = () => writeLang(t.switchLang);

  return (
    <main className="page">
      <header className="header">
        <Image
          src="/images/portrait.png"
          alt={t.portraitAlt}
          width={88}
          height={88}
          className="portrait"
          priority
        />
        <div style={{ flex: "1 1 260px" }}>
          <h1>{t.name}</h1>
          <p className="muted">{t.tagline}</p>
          <p className="small">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <span className="muted">{" · "}</span>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </div>
      </header>

      <nav className="nav" aria-label="Navigation principale">
        {t.nav.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
        <button type="button" className="lang" onClick={switchLang} lang={t.switchLang}>
          {t.switchLabel}
        </button>
      </nav>

      <div className="prose">
        {t.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>
          {t.current.before}
          <a href={LINKS.betterPlanning} target="_blank" rel="noopener noreferrer">
            {t.current.link}
          </a>
          {t.current.after}
        </p>
        <p>
          {t.motto.before}
          <em lang="en">{t.motto.quote}</em>
        </p>
      </div>

      <section id="projets" aria-labelledby="projets-title">
        <h2 id="projets-title">{t.projectsTitle}</h2>
        <div className="projects">
          {t.projects.map((project) => {
            const internal = project.href.startsWith("/");
            return (
              <div key={project.name}>
                <h3>
                  <Image
                    src={project.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="project-icon"
                  />
                  {internal ? (
                    <Link href={project.href}>{project.name}</Link>
                  ) : (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  )}{" "}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    · {project.label}
                  </span>
                </h3>
                <p>{project.desc}</p>
              </div>
            );
          })}
        </div>
        <p className="muted small" style={{ margin: 0 }}>
          {t.privateNote}
        </p>
      </section>

      <section id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">{t.experienceTitle}</h2>
        <Timeline items={t.experience} />
      </section>

      <section id="formation" aria-labelledby="formation-title">
        <h2 id="formation-title">{t.educationTitle}</h2>
        <Timeline items={t.education} />
        <p className="muted small" style={{ margin: "20px 0 0" }}>
          {t.languages}
        </p>
      </section>

      <section id="outils" aria-labelledby="outils-title">
        <h2 id="outils-title">{t.toolsTitle}</h2>
        <p style={{ margin: 0 }}>{t.tools}</p>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{t.contactTitle}</h2>
        <p style={{ margin: "0 0 12px" }}>
          {t.contactMail.before}
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          {t.contactMail.after}
        </p>
        <p style={{ margin: 0 }}>
          {t.contactElsewhere.before}
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {", "}
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {t.contactElsewhere.and}
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          {t.contactElsewhere.after}
        </p>
      </section>

      <footer className="footer">
        <p>{t.updated}</p>
      </footer>
    </main>
  );
}
