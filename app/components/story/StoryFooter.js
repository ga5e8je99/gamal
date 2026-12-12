"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

export default function StoryFooter() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <footer className="s-footer">
      <div className="s-shell">
        <div className="s-footer__grid">
          <div data-aos="vital-blur">
            <p className="s-footer__name">Gamal Ahmed</p>
            <p className="s-footer__role">{copy.footer.role}</p>
          </div>

          <div className="s-footer__col" data-aos="vital-blur" data-aos-delay="100">
            <ul>
              <li>
                <a href="#work">{copy.nav.work}</a>
              </li>
              <li>
                <a href="#about">{copy.nav.about}</a>
              </li>
              <li>
                <a href="#experience">{copy.nav.experience}</a>
              </li>
              <li>
                <a href="#clients">{copy.clients.title}</a>
              </li>
            </ul>
          </div>

          <div className="s-footer__col" data-aos="vital-blur" data-aos-delay="150">
            <ul>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.github} target="_blank" rel="noopener">
                  GitHub
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={CONTACT.cv} target="_blank" rel="noopener">
                  {copy.nav.cv}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="s-footer__bottom" data-aos="vital-blur" data-aos-delay="150">
          <span>{copy.footer.rights}</span>
          <span>{copy.footer.note}</span>
          <a href="#top">{copy.footer.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}
