"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "@/components/Reveal";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <section id="about" className="frame frame--cream">
      <div className="inner" style={{ paddingBlock: "clamp(40px, 7vw, 72px)" }}>
        <Reveal>
          <p className="label" style={{ marginBottom: "1rem" }}>{a.sectionLabel} · {t.hero.title}</p>
          <h2 className="display-lg" style={{ marginBottom: "1.75rem" }}>{a.title} <span style={{ color: "var(--blue)" }}>{a.titleAccent}</span></h2>
          <div style={{ display: "grid", gap: "1rem", maxWidth: "44rem" }}>
            <p className="lead">{a.bio1}</p>
            <p>{a.bio2}</p>
            <p>{a.bio3}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
