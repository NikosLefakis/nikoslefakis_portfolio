"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { projectsData, type Project } from "@/data/projects";
import Reveal from "@/components/Reveal";

const FRAME_BY_INDEX = ["frame--ink", "frame--acid", "frame--cream"];
const STACK_QUERY = "(prefers-reduced-motion: no-preference)";
const STACK_TOP_DESKTOP = 100;
const STACK_TOP_MOBILE = 80;
const STACK_BOTTOM_GAP = 16;
const DESKTOP_MIN_WIDTH = 1024;

function useStackingCards(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const media = window.matchMedia(STACK_QUERY);
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-card]"));
    let raf = 0;

    const reset = () => cards.forEach((c) => { c.style.transform = ""; c.style.filter = ""; c.style.top = ""; });
    const update = () => {
      raf = 0;
      if (!media.matches) return reset();
      const wanted = window.innerWidth >= DESKTOP_MIN_WIDTH ? STACK_TOP_DESKTOP : STACK_TOP_MOBILE;
      cards.forEach((card, i) => {
        // A card taller than the screen (common on phones) must stay fully readable: it pins when its
        // bottom edge reaches the bottom of the screen instead of its top edge reaching the header.
        const top = `${Math.min(wanted, window.innerHeight - card.offsetHeight - STACK_BOTTOM_GAP)}px`;
        if (card.style.top !== top) card.style.top = top;
        const next = cards[i + 1];
        if (!next) return;
        const progress = Math.min(Math.max((window.innerHeight - next.getBoundingClientRect().top) / window.innerHeight, 0), 1);
        card.style.transform = `scale(${1 - progress * 0.05})`;
        card.style.filter = `brightness(${1 - progress * 0.35})`;
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      cancelAnimationFrame(raf);
      reset();
    };
  }, [containerRef]);
}

function ProjectFrame({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage();
  const theme = FRAME_BY_INDEX[index % FRAME_BY_INDEX.length];
  const flip = index % 2 === 1;
  const url = project.links.website;
  return (
    <article data-card className={`frame project ${theme} ${flip ? "project--flip" : ""}`}>
      <div className="project__body">
        <div>
          <span className="chip chip--status label">{t.projects.status[project.status]}</span>
          <h3 className="project__title">{project.title}</h3>
          <p className="project__text">{project.description}</p>
          <div className="project__meta">
            {project.tags.slice(0, 6).map((tag) => <span key={tag} className="chip">{tag}</span>)}
          </div>
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className={`btn ${theme === "frame--ink" ? "" : "btn--ink"}`}>
              {t.projects.openLive} ↗
            </a>
          )}
        </div>
        {project.image && url && (
          <a href={url} target="_blank" rel="noopener noreferrer" className="shot" aria-label={`${project.title}: ${t.projects.openLive}`}>
            <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" />
            <span className="shot__pill">Open ↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

function ArchiveRow({ project }: { project: Project }) {
  const { t } = useLanguage();
  const { github, figma, website } = project.links;
  const links = [
    github && { href: github, label: t.projects.openSource },
    figma && { href: figma, label: t.projects.openPrototype },
    website && { href: website, label: t.projects.openLive },
  ].filter(Boolean) as { href: string; label: string }[];
  return (
    <div>
      <div className="rows__main">
        <span className="rows__name">{project.title}</span>
        <span className="rows__sub">{project.description}</span>
        <span className="rows__sub" style={{ opacity: 0.7 }}>{project.tags.join(" · ")}</span>
      </div>
      <div className="rows__aside">
        <span className="chip chip--status label">{t.projects.status[project.status]}</span>
        <div className="rows__links">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--cream btn--sm">{l.label} ↗</a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const stackRef = useRef<HTMLDivElement>(null);
  useStackingCards(stackRef);
  const featured = projectsData.filter((p) => p.status === "live");
  const archive = projectsData.filter((p) => p.status !== "live");

  return (
    <section id="projects">
      <div className="inner sec-head">
        <Reveal>
          <p className="label">{t.projects.sectionLabel}</p>
          <h2 className="display-lg">{t.projects.title} <span style={{ color: "var(--acid)" }}>{t.projects.titleAccent}</span></h2>
        </Reveal>
      </div>
      <div className="stack" ref={stackRef}>
        {featured.map((p, i) => <ProjectFrame key={p.title} project={p} index={i} />)}
      </div>
      <div className="frame frame--blue">
        <div className="inner" style={{ paddingBlock: "clamp(40px, 7vw, 72px)" }}>
          <Reveal>
            <h3 className="display-lg" style={{ marginBottom: "2rem" }}>{t.projects.archive}</h3>
            <div className="rows">
              {archive.map((p) => <ArchiveRow key={p.title} project={p} />)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
