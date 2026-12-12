"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryExperience() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-section" id="experience">
      <div className="s-shell">
        <div className="s-section__head">
          <div>
            <p className="s-eyebrow" data-aos="vital-blur">{copy.experience.eyebrow}</p>
            <h2 className="s-h2 s-mask">
              <span data-aos="vital-mask" data-aos-delay="100">{copy.experience.title}</span>
            </h2>
          </div>
        </div>

        <div className="s-exp">
          <span className="s-rule" data-aos="vital-line" data-aos-duration="1200" aria-hidden="true" />
          {copy.experience.roles.map((item, idx) => (
            <div className="s-exp__slot" key={item.role + item.period} data-scroll-3d="unfold">
              <div
                className="s-exp__row"
                data-aos="vital-blur"
                data-aos-delay={String(Math.min(idx, 4) * 100)}
              >
                <div className="s-exp__period">{item.period}</div>
                <div>
                  <h3 className="s-exp__role">{item.role}</h3>
                  <p className="s-exp__org">{item.org}</p>
                  {item.line ? <p className="s-exp__line">{item.line}</p> : null}
                </div>
                <div className="s-exp__place">{item.place}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="s-exp__foot" data-aos="vital-blur" data-aos-delay="150">
          <a className="s-btn s-btn--ghost" href={CONTACT.cv} target="_blank" rel="noopener">
            {copy.experience.cv}
          </a>
        </div>
      </div>
    </section>
  );
}
