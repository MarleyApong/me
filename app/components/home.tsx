"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { CONTENT, LINKS, type Lang, type TimelineItem } from "../lib/content";

const STORAGE_KEY = "mlya.lang";

// Icônes des projets masquées pour l'instant : passer à true pour les réafficher.
const SHOW_PROJECT_ICONS = false;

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

// Thème : "auto" suit l'appareil (même en direct), "light" et "dark" sont forcés.
// Le choix forcé est gardé dans localStorage ; "auto" = pas de valeur gardée.
// L'attribut data-theme sur <html> est posé avant le rendu par app/layout.tsx.
type ThemePref = "auto" | "light" | "dark";
const THEME_KEY = "mlya.theme";
const THEME_ORDER: ThemePref[] = ["auto", "light", "dark"];
const DARK_QUERY = "(prefers-color-scheme: dark)";
const themeListeners = new Set<() => void>();

function readThemePref(): ThemePref {
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "light" || saved === "dark" ? saved : "auto";
}

function applyTheme() {
  const pref = readThemePref();
  const dark = pref === "auto" ? window.matchMedia(DARK_QUERY).matches : pref === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  // En mode auto, suivre l'appareil quand il change de mode
  const media = window.matchMedia(DARK_QUERY);
  media.addEventListener("change", applyTheme);
  return () => {
    themeListeners.delete(listener);
    media.removeEventListener("change", applyTheme);
  };
}

function writeThemePref(pref: ThemePref) {
  if (pref === "auto") localStorage.removeItem(THEME_KEY);
  else localStorage.setItem(THEME_KEY, pref);
  applyTheme();
  themeListeners.forEach((listener) => listener());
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

  const themePref = useSyncExternalStore(subscribeTheme, readThemePref, (): ThemePref => "auto");
  const switchTheme = () =>
    writeThemePref(THEME_ORDER[(THEME_ORDER.indexOf(themePref) + 1) % THEME_ORDER.length]);
  const themeLabel = t.theme[themePref];

  return (
    <main className="page home">
      <header className="header">
        <Image
          src="/images/portrait.png"
          alt={t.portraitAlt}
          width={88}
          height={88}
          className="portrait"
          priority
        />
        <div>
          <h1>{t.name}</h1>
          <p className="muted">{t.tagline}</p>
          <p className="small links">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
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
        <button
          type="button"
          className="lang"
          onClick={switchTheme}
          aria-label={`${t.theme.label} ${themeLabel}`}
        >
          {themeLabel}
        </button>
        <button type="button" className="lang lang--next" onClick={switchLang} lang={t.switchLang}>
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
                  <span className="project-name">
                    {SHOW_PROJECT_ICONS && (
                      <Image
                        src={project.icon}
                        alt=""
                        width={project.iconSize?.[0] ?? 18}
                        height={project.iconSize?.[1] ?? 18}
                        className="project-icon"
                      />
                    )}
                    {internal ? (
                      <Link href={project.href}>{project.name}</Link>
                    ) : (
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        {project.name}
                      </a>
                    )}
                  </span>
                  <span className="muted project-label">
                    {project.label}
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
        <ul className="tools">
          {t.tools.map((tool) => (
            <li key={tool.name}>
              <a href={tool.href} target="_blank" rel="noopener noreferrer">
                {tool.name}
              </a>
              <span className="muted tool-note">{tool.note}</span>
            </li>
          ))}
        </ul>
        <p className="muted small" style={{ margin: "20px 0 0" }}>
          {t.toolsMore}
        </p>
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
