"use client";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="frame frame--blue" style={{ minHeight: "calc(100svh - 20px)", display: "grid", placeItems: "center" }}>
      <div className="inner" style={{ textAlign: "center", paddingBlock: "4rem" }}>
        <p className="label">{t.notFound.label}</p>
        <h1 className="display-xl" style={{ fontSize: "clamp(6rem, 24vw, 16rem)", margin: "1rem 0" }}>404</h1>
        <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>{t.notFound.title}</h2>
        <p className="lead" style={{ margin: "1rem auto 2rem", maxWidth: "26rem" }}>{t.notFound.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", justifyContent: "center" }}>
          <Link href="/" className="btn">{t.notFound.home}</Link>
          <Link href="/#projects" className="btn btn--cream">{t.notFound.projects}</Link>
        </div>
      </div>
    </section>
  );
}
