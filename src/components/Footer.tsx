"use client";
import { useLanguage } from "@/contexts/LanguageContext";
import { LogoMark } from "@/components/LogoMark";

const SOCIALS = [
  { href: "https://github.com/NikosLefakis", label: "GitHub" },
  { href: "https://www.linkedin.com/in/nikoslefakis/", label: "LinkedIn" },
  { href: "mailto:lefnick@gmail.com", label: "Email" },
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
        <nav aria-label="Social" style={{ display: "flex", gap: "1.5rem", fontWeight: 600 }}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
      </div>
      <p style={{ marginTop: "1.5rem", fontSize: "0.875rem", opacity: 0.7 }}>
        © {new Date().getFullYear()} Nikos Lefakis. {t.footer.rights}
      </p>
    </footer>
  );
}
