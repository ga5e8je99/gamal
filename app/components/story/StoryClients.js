"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryClients() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-section s-clients" id="clients">
      <div className="s-shell">
        <div className="s-section__head" data-reveal>
          <div>
            <p className="s-eyebrow">{copy.clients.eyebrow}</p>
            <h2 className="s-h2">{copy.clients.title}</h2>
          </div>
          <p className="s-lead" style={{ marginTop: 0, maxWidth: "42ch" }}>
            {copy.clients.lead}
          </p>
        </div>

        <div className="s-clients__grid" data-reveal>
          {copy.clients.items.map((item, index) => (
            <div className="s-clients__item" key={item.title}>
              <span className="s-card__num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="s-clients__title">{item.title}</h3>
              <p className="s-clients__text">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="s-clients__foot" data-reveal>
          <a className="s-btn" href={CONTACT.whatsapp} target="_blank" rel="noopener">
            {copy.clients.cta}
          </a>
          <span className="s-note">{copy.clients.ctaNote}</span>
        </div>
      </div>
    </section>
  );
}
