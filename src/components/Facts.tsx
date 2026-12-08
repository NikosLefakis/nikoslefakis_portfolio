"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import { projectsData } from "@/data/projects";
import { certificationsData } from "@/data/certifications";
import CountUp from "@/components/CountUp";

export default function Facts() {
  const { t } = useLanguage();
  const items = [
    { n: projectsData.filter((p) => p.status === "live").length, label: t.facts.live },
    { n: projectsData.length, label: t.facts.projects },
    { n: certificationsData.length, label: t.facts.certs },
  ];
  return (
    <section className="frame frame--acid" aria-label="Facts">
      <div className="facts">
        {items.map(({ n, label }) => (
          <div key={label}>
            <span className="facts__n"><CountUp to={n} /></span>
            <span className="facts__l label">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
