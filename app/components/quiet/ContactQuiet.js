"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

export default function ContactQuiet() {
  const { t } = useLanguage();
  const whatsapp = `https://wa.me/${INITIAL_PROFILE.whatsapp.replace(/[^\d]/g, "")}`;
  const socials = INITIAL_PROFILE.socials || {};

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <p className="eyebrow">{t("quiet.contactEyebrow", "Contact")}</p>
        <h2>{t("quiet.contactTitle", "Email is the fastest way to reach me")}</h2>

        <div className="contact-grid">
          <div className="links-list">
            <a href={`mailto:${INITIAL_PROFILE.email}`}>{INITIAL_PROFILE.email}</a>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              {t("contact.whatsappChat", "WhatsApp")} · {INITIAL_PROFILE.phone}
            </a>
            {socials.github ? (
              <a href={socials.github} target="_blank" rel="noreferrer">
                github.com/ga5e8je99
              </a>
            ) : null}
            {socials.linkedin ? (
              <a href={socials.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            <a href={INITIAL_PROFILE.resumeUrl} download>
              {t("quiet.cvLong", "Download CV (PDF)")}
            </a>
          </div>

          <div>
            <p className="muted">
              {t(
                "quiet.contactNote",
                "Based in Cairo, working remotely with clients in Egypt and abroad. If you are hiring, the CV and the case studies above cover the rest; if you have a project, send me a line about what you need and a rough timeline."
              )}
            </p>
            <p className="small" style={{ marginTop: "16px" }}>
              {t("contact.repliesWithin", "Typically replies within 24 hours")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
