"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import { skillGroups } from "@/data/skills";
import { certificationsData } from "@/data/certifications";
import Reveal from "@/components/Reveal";

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="frame frame--acid">
      <div className="inner two">
        <Reveal>
          <p className="label" style={{ marginBottom: "1rem" }}>{t.skills.sectionLabel}</p>
          <h2 className="display-lg">{t.skills.title} {t.skills.titleAccent}</h2>
          <dl className="kv" style={{ margin: "2rem 0 0" }}>
            {skillGroups.map((group, i) => (
              <div key={i}>
                <dt>{t.skills.categories[i]}</dt>
                <dd>{group.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal>
          <p className="label" style={{ marginBottom: "1rem" }}>{t.certifications.sectionLabel}</p>
          <h3 className="display-lg" style={{ fontSize: "clamp(1.75rem, 3.6vw, 3rem)" }}>{t.certifications.title} {t.certifications.titleAccent}</h3>
          <div className="rows" style={{ marginTop: "2rem" }}>
            {certificationsData.map((c) => (
              <div key={c.title}>
                <span className="rows__name" style={{ fontSize: "1.2rem" }}>{c.title}</span>
                <span className="rows__sub">{c.issuer} · {c.date}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
