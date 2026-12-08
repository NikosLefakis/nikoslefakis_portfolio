"use client";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import Ticker from "@/components/Ticker";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="home" className="frame frame--blue hero">
      <div className="inner hero__layout">
        <div className="hero__head">
          <p className="label fade-in chip chip--status" style={{ animationDelay: "0.1s" }}>{t.hero.badge}</p>
          <h1 className="hero__title" style={{ marginTop: "1.25rem" }}>
            {t.hero.headline.map((line: string) => (
              <span key={line} className="hero__line"><span>{line}</span></span>
            ))}
          </h1>
        </div>
        <div className="hero__copy fade-in">
          <p className="label" style={{ marginBottom: "0.75rem" }}>{t.hero.title} · {t.hero.location}</p>
          <p className="lead" style={{ maxWidth: "34rem" }}>{t.hero.intro}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", marginTop: "1.75rem" }}>
            <a href="#projects" className="btn">{t.hero.viewProjects} ↓</a>
            <a href="#contact" className="btn btn--cream">{t.nav.letsTalk}</a>
          </div>
        </div>
        <div className="photo">
          <Image src="/assets/profile.webp" alt="Nikos Lefakis" fill sizes="(min-width: 900px) 340px, 300px" priority />
        </div>
      </div>
      <Ticker />
    </section>
  );
}
