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
          <div data-reveal>
            <p className="s-eyebrow">{copy.about.eyebrow}</p>
            <h2 className="s-h2">{copy.about.title}</h2>
            <div className="s-facts">
              {copy.about.facts.map((fact) => (
                <div className="s-facts__row" key={fact.k}>
                  <span className="s-facts__k">{fact.k}</span>
                  <span className="s-facts__v">{fact.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal style={{ transitionDelay: "90ms" }}>
            <div className="s-bio">
              <p>{copy.about.bio1}</p>
              <p>{copy.about.bio2}</p>
            </div>

            <dl className="s-stack">
              <div className="s-stack__row">
                <dt>{copy.about.stackFrontend}</dt>
                <dd>{STACK.frontend}</dd>
              </div>
              <div className="s-stack__row">
                <dt>{copy.about.stackBackend}</dt>
                <dd>{STACK.backend}</dd>
              </div>
              <div className="s-stack__row">
                <dt>{copy.about.stackTools}</dt>
                <dd>{STACK.tools}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
