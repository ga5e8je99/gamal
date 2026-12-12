"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import Tilt3D from "@/app/components/story/Tilt3D";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function ProjectDetailQuiet({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const href = (item) => `/projects/${item.slug || item.id}`;

  useAOS([language, project.id]);

  return (
    <>
      <SiteHeader />

      <main>
        <article className="wrap detail-head">
          <Link href="/#work" className="small link" data-aos="vital-blur" data-aos-offset="0">
            ← {labels.backToProjects}
          </Link>

          <p className="eyebrow" style={{ marginTop: "28px" }} data-aos="vital-blur" data-aos-offset="0" data-aos-delay="50">
            {project.category}
          </p>
          <h1 className="s-mask">
            <span data-aos="vital-mask" data-aos-offset="0" data-aos-delay="100">
              {project.title}
            </span>
          </h1>
          <p className="lede" data-aos="vital-blur" data-aos-offset="0" data-aos-delay="150">{project.tagline}</p>

          <div className="actions" data-aos="vital-blur" data-aos-offset="0" data-aos-delay="200">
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
            <div data-aos="vital-clip" data-aos-offset="0" data-aos-delay="200" data-aos-duration="1150">
              <Tilt3D maxTilt={4} scale={1.01}>
                <Image
                  className="detail-hero"
                  src={project.image}
                  alt={project.title}
                  width={1200}
                  height={630}
                />
              </Tilt3D>
            </div>
          ) : null}

          <dl className="detail-meta" data-aos="vital-blur">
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

        <section className="section" data-aos="vital-blur">
          <div className="wrap">
            <p className="eyebrow">{labels.aboutTheProject}</p>
            <p className="muted">{project.overview}</p>
          </div>
        </section>

        <section className="section" data-aos="vital-blur">
          <div className="wrap">
            <p className="eyebrow">{labels.myRole}</p>
            <p className="muted">{project.role}</p>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="cols">
              <div data-aos="vital-blur">
                <p className="eyebrow">{labels.theChallenge}</p>
                <p className="muted">{project.problem}</p>
              </div>
              <div data-aos="vital-blur" data-aos-delay="100">
                <p className="eyebrow">{labels.theSolution}</p>
                <p className="muted">{project.solution}</p>
              </div>
            </div>
          </div>
        </section>

        {project.features?.length ? (
          <section className="section">
            <div className="wrap">
              <p className="eyebrow" data-aos="vital-blur">{labels.keyFeatures}</p>
              <div>
                {project.features.map((feature, idx) => (
                  <div
                    className="feature-row"
                    key={feature.title}
                    data-aos="vital-blur"
                    data-aos-delay={String(Math.min(idx, 4) * 50)}
                  >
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
              <div data-aos="vital-blur">
                <p className="eyebrow">{labels.measurableOutcome}</p>
                <p className="muted">{project.impact}</p>
              </div>
              <div data-aos="vital-blur" data-aos-delay="100">
                <p className="eyebrow">{labels.techToolsUsed}</p>
                <p className="muted">{(project.technologies || []).join(", ")}</p>
              </div>
            </div>
          </div>
        </section>

        <nav className="wrap pager" data-aos="vital-blur">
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
