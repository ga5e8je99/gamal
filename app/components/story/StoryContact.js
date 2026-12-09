"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryContact() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-contact" id="contact">
      <div className="s-shell">
        <p className="s-eyebrow" data-reveal>
          {copy.contact.eyebrow}
        </p>
        <h2 className="s-contact__title" data-reveal>
          {copy.contact.title}
        </h2>

        <a className="s-contact__mail" href={`mailto:${CONTACT.email}`} data-reveal>
          {CONTACT.email}
        </a>

        <div className="s-contact__links" data-reveal>
          <a className="s-contact__link" href={CONTACT.whatsapp} target="_blank" rel="noopener">
            {copy.contact.whatsapp} · {CONTACT.whatsappLabel}
          </a>
          <a className="s-contact__link" href={CONTACT.github} target="_blank" rel="noopener">
            {CONTACT.githubLabel}
          </a>
          <a className="s-contact__link" href={CONTACT.linkedin} target="_blank" rel="noopener">
            {copy.contact.linkedin}
          </a>
          <a className="s-contact__link" href={CONTACT.cv} target="_blank" rel="noopener">
            {copy.contact.cv}
          </a>
        </div>

        <p className="s-contact__note" data-reveal>
          {copy.contact.note}
        </p>
      </div>
    </section>
  );
}
