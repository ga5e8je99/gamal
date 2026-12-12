"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "@/app/components/quiet/SiteFooter";
import { useSettle, splitTitle, subtitleOf } from "./useSettle";

// B · Dossier. The facts ride along in a sticky rail while the case study
// scrolls past; images break the measure, everything else is a hairline rule.
export default function VariantB({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const [lead, accent] = splitTitle(project.title);
  const subtitle = subtitleOf(project.title);
  const href = (item) => `/projects/${item.slug || item.id}?v=b`;

  useAOS([language, project.id]);
  useSettle([language, project.id]);

  return (
    <div className="pv pv-b" dir={language === "ar" ? "rtl" : "ltr"}>
      <SiteNav />

      <main>
        <header className="pv-b__head">
          <Link href="/#work" className="pv-b__back">
            ← {labels.backToProjects}
          </Link>
          <p className="pv-b__eyebrow">{project.category}</p>
          <h1>
            {lead} {accent ? <span>{accent}</span> : null}
          </h1>
          <p className="pv-b__sub">{subtitle || project.tagline}</p>
        </header>

        <div className="pv-b__layout">
          <aside className="pv-b__rail">
            <div className="pv-b__railInner">
              <p className="pv-b__railLabel">{labels.techStack}</p>
              <ul className="pv-b__stack">
                {(project.technologies || []).map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <dl className="pv-b__facts">
                <div>
                  <dt>{labels.timeline}</dt>
                  <dd>{project.duration}</dd>
                </div>
                <div>
                  <dt>{labels.clientType}</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>{labels.category}</dt>
                  <dd>{project.category}</dd>
                </div>
              </dl>

              <div className="pv-b__railLinks">
                {project.liveLink ? (
                  <a href={project.liveLink} target="_blank" rel="noreferrer">
                    {labels.liveDemo} ↗
                  </a>
                ) : null}
                {project.githubLink ? (
                  <a href={project.githubLink} target="_blank" rel="noreferrer">
                    {labels.sourceCode} ↗
                  </a>
                ) : null}
              </div>
            </div>
          </aside>

          <div className="pv-b__col">
            <section data-settle>
              <p className="pv-b__label">{labels.aboutTheProject}</p>
              <p className="pv-b__text">{project.overview}</p>
            </section>

            <section data-settle>
              <p className="pv-b__label">{labels.myRole}</p>
              <p className="pv-b__text">{project.role}</p>
            </section>


            <section data-settle>
              <p className="pv-b__label">{labels.theChallenge}</p>
              <p className="pv-b__text">{project.problem}</p>
            </section>

            <section data-settle>
              <p className="pv-b__label">{labels.theSolution}</p>
              <p className="pv-b__text">{project.solution}</p>
            </section>

            {project.features?.length ? (
              <section data-settle>
                <p className="pv-b__label">{labels.keyFeatures}</p>
                <ul className="pv-b__features">
                  {project.features.map((feature) => (
                    <li key={feature.title}>
                      <h3>{feature.title}</h3>
                      <p>{feature.desc}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section data-settle>
              <p className="pv-b__label">{labels.measurableOutcome}</p>
              <p className="pv-b__text">{project.impact}</p>
            </section>
          </div>
        </div>

        {project.image ? (
          <figure className="pv-b__bleed" data-settle>
            <Image src={project.image} alt={project.title} width={1600} height={900} />
            <figcaption>
              {project.title.split(" – ")[0]} · {project.category}
            </figcaption>
          </figure>
        ) : null}

        <nav className="pv-b__pager" data-settle>
          {prevProject ? <Link href={href(prevProject)}>← {prevProject.title.split(" – ")[0]}</Link> : <span />}
          {nextProject ? <Link href={href(nextProject)}>{nextProject.title.split(" – ")[0]} →</Link> : null}
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
