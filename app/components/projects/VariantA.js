"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "@/app/components/quiet/SiteFooter";
import { useSettle, splitTitle, subtitleOf } from "./useSettle";

// A · Editorial. The hero's own voice carried onto the case study: serif
// display, numbered sections, images in a hairline frame with a mono caption.
export default function VariantA({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const [lead, accent] = splitTitle(project.title);
  const subtitle = subtitleOf(project.title);
  const href = (item) => `/projects/${item.slug || item.id}?v=a`;

  useAOS([language, project.id]);
  useSettle([language, project.id]);

  return (
    <div className="pv pv-a" dir={language === "ar" ? "rtl" : "ltr"}>
      <SiteNav />

      <main>
        <article className="pv-a__head">
          <Link href="/#work" className="pv-a__back">
            ← {labels.backToProjects}
          </Link>

          <p className="pv-a__eyebrow">{project.category}</p>

          <h1 className="pv-a__title">
            {lead} {accent ? <em>{accent}</em> : null}
          </h1>

          <p className="pv-a__sub">{subtitle || project.tagline}</p>

          <dl className="pv-a__facts">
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
            <div>
              <dt>{labels.techStack}</dt>
              <dd>{(project.technologies || []).join(", ")}</dd>
            </div>
          </dl>
        </article>

        {project.image ? (
          <figure className="pv-a__figure">
            <div className="pv-a__frame">
              <Image src={project.image} alt={project.title} width={1200} height={630} priority />
            </div>
            <figcaption>
              {project.title.split(" – ")[0]} · {project.category} · {project.duration}
            </figcaption>
          </figure>
        ) : null}

        <section className="pv-a__body">
          <div className="pv-a__row" data-settle>
            <p className="pv-a__num">01</p>
            <div>
              <h2>{labels.aboutTheProject}</h2>
              <p>{project.overview}</p>
            </div>
          </div>

          <div className="pv-a__row" data-settle>
            <p className="pv-a__num">02</p>
            <div>
              <h2>{labels.myRole}</h2>
              <p>{project.role}</p>
            </div>
          </div>

          <div className="pv-a__row" data-settle>
            <p className="pv-a__num">03</p>
            <div>
              <h2>{labels.theChallenge}</h2>
              <p>{project.problem}</p>
            </div>
          </div>

          <div className="pv-a__row" data-settle>
            <p className="pv-a__num">04</p>
            <div>
              <h2>{labels.theSolution}</h2>
              <p>{project.solution}</p>
            </div>
          </div>

          {project.features?.length ? (
            <div className="pv-a__row" data-settle>
              <p className="pv-a__num">05</p>
              <div>
                <h2>{labels.keyFeatures}</h2>
                <ul className="pv-a__features">
                  {project.features.map((feature) => (
                    <li key={feature.title}>
                      <h3>{feature.title}</h3>
                      <p>{feature.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="pv-a__row" data-settle>
            <p className="pv-a__num">06</p>
            <div>
              <h2>{labels.measurableOutcome}</h2>
              <p>{project.impact}</p>
              <div className="pv-a__links">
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
          </div>
        </section>

        <nav className="pv-a__pager" data-settle>
          {prevProject ? <Link href={href(prevProject)}>← {prevProject.title.split(" – ")[0]}</Link> : <span />}
          {nextProject ? <Link href={href(nextProject)}>{nextProject.title.split(" – ")[0]} →</Link> : null}
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
