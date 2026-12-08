"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LogoMark } from "@/components/LogoMark";

const SECTION_IDS = ["home", "projects", "about", "skills", "contact"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { name: t.nav.home, id: "home" },
    { name: t.nav.projects, id: "projects" },
    { name: t.nav.about, id: "about" },
    { name: t.nav.skills, id: "skills" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    SECTION_IDS.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <a href="#home" className="nav__brand" aria-label="Nikos Lefakis">
          <LogoMark className="w-9 h-9 shrink-0" />
          <span className="hidden sm:inline">Nikos Lefakis</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="nav__link" aria-current={active === l.id}>{l.name}</a>
          ))}
        </nav>
        <div className="nav__actions">
          <div className="lang" role="group" aria-label="Language">
            {(["en", "el"] as const).map((code) => (
              <button key={code} type="button" aria-pressed={language === code} onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
          <a href="#contact" className="btn btn--sm nav__cta">{t.nav.letsTalk}</a>
          <button type="button" className="nav__menu" aria-expanded={menuOpen} aria-controls="mobile-sheet" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </header>
      {menuOpen && (
        <nav id="mobile-sheet" className="sheet" aria-label="Mobile">
          {[...links, { name: t.nav.letsTalk, id: "contact" }].map((l) => (
            <a key={l.id} href={`#${l.id}`} className="nav__link" aria-current={active === l.id} onClick={() => setMenuOpen(false)}>{l.name}</a>
          ))}
        </nav>
      )}
    </>
  );
}
