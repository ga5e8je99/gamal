"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";
import Tilt3D from "./Tilt3D";

export default function StoryClients() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-section s-clients" id="clients">
      <div className="s-shell">
        <div className="s-section__head">
          <div>
            <p className="s-eyebrow" data-aos="vital-blur">{copy.clients.eyebrow}</p>
            <h2 className="s-h2 s-mask">
              <span data-aos="vital-mask" data-aos-delay="100">{copy.clients.title}</span>
            </h2>
          </div>
          <p className="s-lead" style={{ marginTop: 0, maxWidth: "42ch" }} data-aos="vital-blur" data-aos-delay="150">
            {copy.clients.lead}
          </p>
        </div>

        <div className="s-clients__grid" data-scroll-3d="plane">
          {copy.clients.items.map((item, index) => (
            <div
              className="s-clients__slot"
              key={item.title}
              data-aos="vital-card"
              data-aos-delay={String(index * 100)}
            >
              <Tilt3D className="s-clients__item" maxTilt={6} scale={1.015}>
                <span className="s-card__num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="s-clients__title">{item.title}</h3>
                <p className="s-clients__text">{item.text}</p>
              </Tilt3D>
            </div>
          ))}
        </div>

        <div className="s-clients__foot" data-aos="vital-blur" data-aos-delay="150">
          <a className="s-btn" href={CONTACT.whatsapp} target="_blank" rel="noopener">
            {copy.clients.cta}
          </a>
          <span className="s-note">{copy.clients.ctaNote}</span>
        </div>
      </div>
    </section>
  );
}
