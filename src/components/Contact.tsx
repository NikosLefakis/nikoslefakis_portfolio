"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Reveal from "@/components/Reveal";
import { useDictation } from "@/lib/useDictation";

const EMAIL = "lefnick@gmail.com";
const CHANNELS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "GitHub", value: "/NikosLefakis", href: "https://github.com/NikosLefakis" },
  { label: "LinkedIn", value: "/in/nikoslefakis", href: "https://www.linkedin.com/in/nikoslefakis/" },
];
type Status = { type: "idle" | "loading" | "success" | "error"; message: string };
const STATUS_VISIBLE_MS = 5000;
// Deliberately simple: something@domain.tld, no spaces. The mail provider does the strict check.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { t, language } = useLanguage();
  const c = t.contact;
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [copied, setCopied] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);
  const clearTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(clearTimer.current), []);

  // Success and error messages disappear on their own so the form returns to a clean state.
  const showStatus = (type: Status["type"], message: string, hideAfterMs?: number) => {
    clearTimeout(clearTimer.current);
    setStatus({ type, message });
    if (hideAfterMs) clearTimer.current = setTimeout(() => setStatus({ type: "idle", message: "" }), hideAfterMs);
  };

  const dictation = useDictation({
    language,
    onText: (text) => setFormData((f) => ({ ...f, message: f.message ? `${f.message.trimEnd()} ${text}` : text })),
    onDenied: () => showStatus("error", c.dictateDenied, STATUS_VISIBLE_MS),
  });

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showStatus("error", c.validation, 3000);
      return;
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      setEmailInvalid(true);
      showStatus("error", c.invalidEmail, 4000);
      document.getElementById("contact-email")?.focus();
      return;
    }
    showStatus("loading", c.sending);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...formData,
          email: formData.email.trim(),
          from_name: "Portfolio Contact Form",
        }),
      });
      const result = await res.json();
      if (result.success) {
        showStatus("success", c.success, STATUS_VISIBLE_MS);
        setFormData(EMPTY_FORM);
      } else {
        showStatus("error", result.message || c.error, STATUS_VISIBLE_MS);
      }
    } catch {
      showStatus("error", c.networkError, STATUS_VISIBLE_MS);
    }
  };

  const loading = status.type === "loading";
  const field = (id: keyof typeof EMPTY_FORM, label: string, placeholder: string, type = "text") => (
    <div className="field">
      {id === "message" ? (
        <div className="field__head">
          <label htmlFor={`contact-${id}`}>{label}</label>
          {dictation.supported && (
            <button type="button" className={`dictate${dictation.listening ? " dictate--on" : ""}`} onClick={dictation.toggle} disabled={loading} aria-pressed={dictation.listening}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
              {dictation.listening ? c.dictateStop : c.dictate}
            </button>
          )}
        </div>
      ) : (
        <label htmlFor={`contact-${id}`}>{label}</label>
      )}
      {id === "message" ? (
        <textarea id={`contact-${id}`} rows={6} className="input" style={{ resize: "vertical" }} placeholder={placeholder}
          value={formData[id]} disabled={loading} onChange={(e) => setFormData({ ...formData, [id]: e.target.value })} />
      ) : (
        <input id={`contact-${id}`} type={type} className="input" aria-invalid={id === "email" && emailInvalid ? true : undefined} placeholder={placeholder} autoComplete={id === "email" ? "email" : id === "name" ? "name" : "off"}
          value={formData[id]} disabled={loading}
          onBlur={(e) => { if (id === "email") setEmailInvalid(e.target.value.trim() !== "" && !EMAIL_PATTERN.test(e.target.value.trim())); }}
          onChange={(e) => { if (id === "email" && emailInvalid) setEmailInvalid(!EMAIL_PATTERN.test(e.target.value.trim())); setFormData({ ...formData, [id]: e.target.value }); }} />
      )}
    </div>
  );

  return (
    <section id="contact" className="frame frame--blue">
      <div className="inner contact">
        <Reveal>
          <p className="label" style={{ marginBottom: "1rem" }}>{c.sectionLabel}</p>
          <h2 className="display-xl">{c.title} <span style={{ color: "var(--acid)" }}>{c.titleAccent}</span></h2>
          <p className="lead" style={{ margin: "1.5rem 0 2rem", maxWidth: "30rem" }}>{c.subtitle}</p>
          <div style={{ display: "grid", gap: "0.9rem", maxWidth: "30rem" }}>
            {CHANNELS.map((ch) => (
              <div key={ch.label} style={{ display: "flex", gap: "0.6rem", alignItems: "stretch" }}>
                <a className="channel" style={{ flex: 1 }} href={ch.href} target={ch.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer">
                  <span style={{ minWidth: 0 }}><span className="k">{ch.label}</span><span className="v">{ch.value}</span></span>
                </a>
                {ch.label === "Email" && (
                  <button type="button" className="btn btn--cream btn--sm" onClick={copyEmail} style={{ minHeight: 56 }}>{copied ? "✓" : "Copy"}</button>
                )}
              </div>
            ))}
          </div>
          <p className="label" style={{ marginTop: "1.75rem" }}>{c.location} · {c.responseTime}</p>
          <div className="project__meta">
            {c.availability.map((item: string) => <span key={item} className="chip">{item}</span>)}
          </div>
        </Reveal>
        <Reveal>
          <form className="form-card" onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: "1rem" }}>
            <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              {field("name", c.nameLabel, c.namePlaceholder)}
              {field("email", c.emailLabel, c.emailPlaceholder, "email")}
            </div>
            {field("subject", c.subjectLabel, c.subjectPlaceholder)}
            {field("message", c.messageLabel, c.messagePlaceholder)}
            {status.type !== "idle" && (
              <p role="status" className={`notice ${status.type === "success" ? "notice--ok" : status.type === "error" ? "notice--err" : ""}`}>{status.message}</p>
            )}
            <button type="submit" className="btn btn--ink" disabled={loading}>{loading ? c.sending : c.send}</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
