"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryExperience() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-section" id="experience">
      <div className="s-shell">
        <div className="s-section__head" data-reveal>
          <div>
            <p className="s-eyebrow">{copy.experience.eyebrow}</p>
            <h2 className="s-h2">{copy.experience.title}</h2>
          </div>
        </div>

        <div className="s-exp" data-reveal>
          {copy.experience.roles.map((item) => (
            <div className="s-exp__row" key={item.role + item.period}>
              <div className="s-exp__period">{item.period}</div>
              <div>
                <h3 className="s-exp__role">{item.role}</h3>
                <p className="s-exp__org">{item.org}</p>
                {item.line ? <p className="s-exp__line">{item.line}</p> : null}
              </div>
              <div className="s-exp__place">{item.place}</div>
            </div>
          ))}
        </div>

        <div className="s-exp__foot" data-reveal>
          <a className="s-btn s-btn--ghost" href={CONTACT.cv} target="_blank" rel="noopener">
            {copy.experience.cv}
          </a>
        </div>
      </div>
    </section>
  );
}
