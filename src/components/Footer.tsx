"use client";
import type { ReactNode } from "react";
import { siGithub } from "simple-icons";
import { useLanguage } from "@/contexts/LanguageContext";
import { LogoMark } from "@/components/LogoMark";

// LinkedIn is not in the simple-icons set any more, so its mark is inlined here.
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const fillIcon = (path: string): ReactNode => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
);
const mailIcon: ReactNode = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" />
  </svg>
);

const SOCIALS = [
  { href: "https://github.com/NikosLefakis", label: "GitHub", icon: fillIcon(siGithub.path) },
  { href: "https://www.linkedin.com/in/nikoslefakis/", label: "LinkedIn", icon: fillIcon(LINKEDIN_PATH) },
  { href: "mailto:lefnick@gmail.com", label: "Email", icon: mailIcon },
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#home" style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.25rem" }}>
          <LogoMark className="w-9 h-9 shrink-0" />
          Nikos Lefakis
        </a>
        <nav aria-label="Social" style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} className="btn btn--cream btn--sm"
              target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              {s.icon}{s.label}
            </a>
          ))}
        </nav>
      </div>
      <p style={{ marginTop: "1.5rem", fontSize: "0.875rem", opacity: 0.7 }}>
        © {new Date().getFullYear()} Nikos Lefakis. {t.footer.rights}
      </p>
    </footer>
  );
}
