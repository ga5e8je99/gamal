"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { STORY } from "./content";

const STACK = {
  frontend: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit",
  backend: "Node.js, Express, PostgreSQL, Prisma, MongoDB, Auth.js",
  tools: "Git, Vercel, Docker, Figma, Postman, Vitest",
};

export default function StoryAbout() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-section s-about" id="about">
      <div className="s-shell">
        <div className="s-about__grid">
          <div data-scroll-3d="depth-left">
            <p className="s-eyebrow" data-aos="vital-blur">{copy.about.eyebrow}</p>
            <h2 className="s-h2 s-mask">
              <span data-aos="vital-mask" data-aos-delay="100">{copy.about.title}</span>
            </h2>
            <div className="s-facts">
              <span className="s-rule" data-aos="vital-line" data-aos-duration="1100" aria-hidden="true" />
              {copy.about.facts.map((fact, idx) => (
                <div
                  className="s-facts__row"
                  key={fact.k}
                  data-aos="vital-blur"
                  data-aos-delay={String(idx * 100)}
                >
                  <span className="s-facts__k">{fact.k}</span>
                  <span className="s-facts__v">{fact.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div data-scroll-3d="depth-right">
            <div className="s-bio">
              <p data-aos="vital-blur" data-aos-delay="100">{copy.about.bio1}</p>
              <p data-aos="vital-blur" data-aos-delay="200">{copy.about.bio2}</p>
            </div>

            <div className="s-stack">
              <span className="s-rule" data-aos="vital-line" data-aos-duration="1100" aria-hidden="true" />
              <dl className="s-stack__list">
                <div className="s-stack__row" data-aos="vital-blur" data-aos-delay="150">
                  <dt>{copy.about.stackFrontend}</dt>
                  <dd>{STACK.frontend}</dd>
                </div>
                <div className="s-stack__row" data-aos="vital-blur" data-aos-delay="250">
                  <dt>{copy.about.stackBackend}</dt>
                  <dd>{STACK.backend}</dd>
                </div>
                <div className="s-stack__row" data-aos="vital-blur" data-aos-delay="350">
                  <dt>{copy.about.stackTools}</dt>
                  <dd>{STACK.tools}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
