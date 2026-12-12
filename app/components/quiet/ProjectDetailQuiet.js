"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import Tilt3D from "@/app/components/story/Tilt3D";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "./SiteFooter";

// The page settles rather than assembles: the title and meta rise a few pixels
// from a legible opacity, the hero shot wipes open and eases back to scale,
// and the case study sections settle in as they arrive. IntersectionObserver
// only, so it leaves lenis alone, and nothing here holds the text back.
function useSettle(deps) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-settle]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default function ProjectDetailQuiet({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const href = (item) => `/projects/${item.slug || item.id}`;

  useAOS([language, project.id]);
  useSettle([language, project.id]);

  return (
    <div className="detail-page">
      <SiteNav />

      <main>
        <article className="wrap detail-head">
          <div className="detail-head__group">
            <div>
              <Link href="/#work" className="small link">
                ← {labels.backToProjects}
              </Link>
            </div>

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
          </div>

          {project.image ? (
            <div className="detail-hero-wrap">
              <div>
                <Tilt3D maxTilt={4} scale={1.01}>
                  <Image
                    className="detail-hero"
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={630}
                    priority
                  />
                </Tilt3D>
              </div>
            </div>
          ) : null}

          <dl className="detail-meta" data-settle>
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

        <section className="section" data-settle>
          <div className="wrap">
            <p className="eyebrow">{labels.aboutTheProject}</p>
            <p className="muted">{project.overview}</p>
          </div>
        </section>

        <section className="section" data-settle>
          <div className="wrap">
            <p className="eyebrow">{labels.myRole}</p>
            <p className="muted">{project.role}</p>
          </div>
        </section>

        <section className="section" data-settle>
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
          <section className="section" data-settle>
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

        <section className="section" data-settle>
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

        <nav className="wrap pager" data-settle>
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
    </div>
  );
}
