"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryContact() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-contact" id="contact">
      <div className="s-shell">
        <div data-scroll-3d="plane">
          <p className="s-eyebrow" data-aos="vital-blur">
            {copy.contact.eyebrow}
          </p>
          <h2 className="s-contact__title s-mask">
            <span data-aos="vital-mask" data-aos-delay="100">
              {copy.contact.title}
            </span>
          </h2>

          <a
            className="s-contact__mail"
            href={`mailto:${CONTACT.email}`}
            data-aos="vital-scale"
            data-aos-delay="150"
          >
            {CONTACT.email}
          </a>

          <div className="s-contact__links" data-aos="vital-blur" data-aos-delay="200">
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

          <p className="s-contact__note" data-aos="vital-blur" data-aos-delay="250">
            {copy.contact.note}
          </p>
        </div>
      </div>
    </section>
  );
}
