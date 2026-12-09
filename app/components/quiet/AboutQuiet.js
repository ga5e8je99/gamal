"use client";

import { useLanguage } from "@/lib/LanguageContext";

const STACK = {
  en: {
    frontend: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit",
    backend: "Node.js, Express, PostgreSQL, Prisma, MongoDB, Auth.js",
    tools: "Git, Vercel, Docker, Figma, Postman, Vitest",
  },
  ar: {
    frontend: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit",
    backend: "Node.js, Express, PostgreSQL, Prisma, MongoDB, Auth.js",
    tools: "Git, Vercel, Docker, Figma, Postman, Vitest",
  },
};

export default function AboutQuiet() {
  const { dict, t, language } = useLanguage();
  const stack = STACK[language] || STACK.en;

  return (
    <section className="section" id="about">
      <div className="wrap">
        <p className="eyebrow">{t("quiet.aboutEyebrow", "About")}</p>
        <h2>{t("quiet.aboutTitle", "How I work")}</h2>

        <div className="cols">
          <div>
            <p className="muted">{dict.about.bio1}</p>
            <p className="muted">{dict.about.bio2}</p>
          </div>

          <div>
            <dl className="stack">
              <div className="stack__row">
                <dt>{t("quiet.stackFrontend", "Frontend")}</dt>
                <dd>{stack.frontend}</dd>
              </div>
              <div className="stack__row">
                <dt>{t("quiet.stackBackend", "Backend")}</dt>
                <dd>{stack.backend}</dd>
              </div>
              <div className="stack__row">
                <dt>{t("quiet.stackTools", "Tools")}</dt>
                <dd>{stack.tools}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
