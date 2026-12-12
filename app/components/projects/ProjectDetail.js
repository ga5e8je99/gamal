"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "@/app/components/quiet/SiteFooter";
import { splitTitle, subtitleOf } from "./title";

// The project page: the cover fills the opening screen and the description
// block - eyebrow, name, one line, links - sits over it in the bottom corner
// of the text column (bottom-left, bottom-right in Arabic), on a scrim that
// is strongest exactly there so the screenshot keeps its own brightness.
// Every project opens the same way; a project with no screenshot opens on a
// typographic cover and the block lands in the same place.
// Two adjustments are made per image rather than globally: a 1024px capture is
// softened instead of stretched sharp and upscaled, and a pale capture gets a
// denser corner so white text still holds on it.
const SOFT_COVERS = new Set([
  "/projectImage/masar-erp.webp",
  "/projectImage/pizza.webp",
  "/projectImage/jobMatch.webp",
  "/projectImage/bookstore.webp",
  "/projectImage/neo.webp",
]);

// Measured, not guessed: mean luminance of each capture's bottom corner.
const LIGHT_COVERS = new Set([
  "/projectImage/shifa.webp",
  "/projectImage/attendance.webp",
  "/projectImage/masar-erp.webp",
  "/projectImage/bookstore.webp",
  "/projectImage/neo.webp",
]);

function coverClassFor(project) {
  if (!project.image) return "pd__cover pd__cover--type";
  const mode = SOFT_COVERS.has(project.image) ? "plate" : "image";
  const light = LIGHT_COVERS.has(project.image) ? " pd__cover--light" : "";
  return `pd__cover pd__cover--${mode}${light}`;
}

export default function ProjectDetail({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const [lead, accent] = splitTitle(project.title);
  const subtitle = subtitleOf(project.title);
  const href = (item) => `/projects/${item.slug || item.id}`;
  const cover = coverClassFor(project);

  useAOS([language, project.id]);

  const statements = [
    { kicker: labels.theChallenge, text: project.problem },
    { kicker: labels.theSolution, text: project.solution },
    { kicker: labels.measurableOutcome, text: project.impact },
  ].filter((item) => item.text);

  const blocks = [
    { kicker: labels.myRole, value: project.role },
    { kicker: labels.techStack, value: (project.technologies || []).join(" · ") },
    {
      kicker: labels.timeline,
      value: [project.duration, project.client].filter(Boolean).join(" · "),
    },
  ].filter((block) => block.value);

  return (
    <div className="pd" dir={language === "ar" ? "rtl" : "ltr"}>
      <SiteNav />

      <main>
        <section className={cover}>
          {project.image ? (
            <div className="pd__coverArt">
              <Image src={project.image} alt="" fill sizes="100vw" priority />
            </div>
          ) : null}
          {/* The same capture again, blurred and masked to the corner the block
              sits in, so the screenshot's own text is not readable behind the
              description and the top of the cover stays sharp. */}
          {project.image ? (
            <div className="pd__coverArt pd__coverArt--soft" aria-hidden="true">
              <Image src={project.image} alt="" fill sizes="100vw" />
            </div>
          ) : null}
          <div className="pd__coverVeil" aria-hidden="true" />
          <div className="pd__coverInner">
            <p className="pd__eyebrow">{project.category}</p>
            <h1>
              {accent ? (
                <>
                  {lead} <em>{accent}</em>
                </>
              ) : (
                <em>{lead}</em>
              )}
            </h1>
            <p className="pd__sub">{subtitle || project.tagline}</p>
            <div className="pd__coverLinks">
              {project.liveLink ? (
                <a className="pd__btn" href={project.liveLink} target="_blank" rel="noreferrer">
                  {labels.liveDemo} ↗
                </a>
              ) : null}
              {project.githubLink ? (
                <a className="pd__btn pd__btn--ghost" href={project.githubLink} target="_blank" rel="noreferrer">
                  {labels.sourceCode} ↗
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {statements.map((item) => (
          <section className="pd__statement" data-aos="vital-blur" key={item.kicker}>
            <p className="pd__kicker">{item.kicker}</p>
            <p className="pd__big">{item.text}</p>
          </section>
        ))}

        <section className="pd__blocks">
          {blocks.map((block, index) => (
            <div data-aos="vital-blur" data-aos-delay={String(index * 90)} key={block.kicker}>
              <p className="pd__kicker">{block.kicker}</p>
              <p>{block.value}</p>
            </div>
          ))}
        </section>

        {project.features?.length ? (
          <section className="pd__features">
            {project.features.slice(0, 4).map((feature, index) => (
              <div data-aos="vital-blur" data-aos-delay={String((index % 2) * 90)} key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </section>
        ) : null}

        <nav className="pd__pager" data-aos="vital-blur">
          {prevProject ? <Link href={href(prevProject)}>← {prevProject.title.split(" – ")[0]}</Link> : <span />}
          {nextProject ? <Link href={href(nextProject)}>{nextProject.title.split(" – ")[0]} →</Link> : null}
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
