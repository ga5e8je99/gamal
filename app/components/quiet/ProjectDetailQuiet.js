"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function ProjectDetailQuiet({ project, prevProject, nextProject }) {
  const { dict, t } = useLanguage();
  const labels = dict.projectDetail;
  const href = (item) => `/projects/${item.slug || item.id}`;

  return (
    <>
      <SiteHeader />

      <main>
        <article className="wrap detail-head">
          <Link href="/#work" className="small link">
            ← {labels.backToProjects}
          </Link>

          <p className="eyebrow" style={{ marginTop: "28px" }}>
            {project.category}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.tagline}</p>

          <div className="actions">
            {project.liveLink ? (
              <a className="btn btn--accent" href={project.liveLink} target="_blank" rel="noreferrer">
                {labels.liveDemo} ↗
              </a>
            ) : null}
            {project.githubLink ? (
              <a className="btn" href={project.githubLink} target="_blank" rel="noreferrer">
                {labels.sourceCode} ↗
              </a>
            ) : null}
          </div>

          {project.image ? (
            <Image
              className="detail-hero"
              src={project.image}
              alt={project.title}
              width={1200}
              height={630}
            />
          ) : null}

          <dl className="detail-meta">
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
              <dd>{(project.technologies || []).slice(0, 3).join(", ")}</dd>
            </div>
          </dl>
        </article>

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">{labels.aboutTheProject}</p>
            <p className="muted">{project.overview}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <p className="eyebrow">{labels.myRole}</p>
            <p className="muted">{project.role}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="cols">
              <div>
                <p className="eyebrow">{labels.theChallenge}</p>
                <p className="muted">{project.problem}</p>
              </div>
              <div>
                <p className="eyebrow">{labels.theSolution}</p>
                <p className="muted">{project.solution}</p>
              </div>
            </div>
          </div>
        </section>

        {project.features?.length ? (
          <section className="section">
            <div className="wrap">
              <p className="eyebrow">{labels.keyFeatures}</p>
              <div>
                {project.features.map((feature) => (
                  <div className="feature-row" key={feature.title}>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="wrap">
            <div className="cols">
              <div>
                <p className="eyebrow">{labels.measurableOutcome}</p>
                <p className="muted">{project.impact}</p>
              </div>
              <div>
                <p className="eyebrow">{labels.techToolsUsed}</p>
                <p className="muted">{(project.technologies || []).join(", ")}</p>
              </div>
            </div>
          </div>
        </section>

        <nav className="wrap pager">
          {prevProject ? (
            <Link href={href(prevProject)} className="small link">
              ← {prevProject.title.split(" – ")[0]}
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link href={href(nextProject)} className="small link">
              {nextProject.title.split(" – ")[0]} →
            </Link>
          ) : null}
        </nav>
      </main>

      <SiteFooter />
    </>
  );
}
