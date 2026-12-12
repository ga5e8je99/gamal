"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "@/app/components/quiet/SiteFooter";
import { useSettle, splitTitle, subtitleOf } from "./useSettle";

// The project page: a full-bleed opening with the name over it, then one
// statement per screen, then short blocks. Two cover treatments live in the
// same system - image-led where the screenshot can carry a full-bleed ground,
// a plate where it cannot - so no project opens on a stretched screenshot or
// an empty frame.
// Only the dark, full-resolution globe carries a full-bleed ground behind the
// name. Every other screenshot is a 1024px UI shot, so it opens as a plate.
const WIDE_COVERS = new Set(["/projectImage/sky.webp"]); // 1440x900

function coverModeFor(project) {
  if (!project.image) return "type";
  return WIDE_COVERS.has(project.image) ? "image" : "plate";
}

export default function ProjectDetail({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const [lead, accent] = splitTitle(project.title);
  const subtitle = subtitleOf(project.title);
  const href = (item) => `/projects/${item.slug || item.id}`;
  const cover = coverModeFor(project);

  useAOS([language, project.id]);
  useSettle([language, project.id]);

  const statements = [
    { kicker: labels.theChallenge, text: project.problem },
    { kicker: labels.theSolution, text: project.solution },
    { kicker: labels.measurableOutcome, text: project.impact },
  ].filter((item) => item.text);

  return (
    <div className="pd" dir={language === "ar" ? "rtl" : "ltr"}>
      <SiteNav />

      <main>
        <section className={`pd__cover pd__cover--${cover}`}>
          {project.image ? (
            <div className="pd__coverArt">
              <Image src={project.image} alt="" fill sizes="100vw" priority />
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
          <section className="pd__statement" data-settle key={item.kicker}>
            <p className="pd__kicker">{item.kicker}</p>
            <p className="pd__big">{item.text}</p>
          </section>
        ))}

        <section className="pd__blocks">
          {[
            { kicker: labels.myRole, value: project.role },
            { kicker: labels.techStack, value: (project.technologies || []).join(" · ") },
            {
              kicker: labels.timeline,
              value: [project.duration, project.client].filter(Boolean).join(" · "),
            },
          ]
            .filter((block) => block.value)
            .map((block) => (
              <div data-settle key={block.kicker}>
                <p className="pd__kicker">{block.kicker}</p>
                <p>{block.value}</p>
              </div>
            ))}
        </section>

        {project.features?.length ? (
          <section className="pd__features" data-settle>
            {project.features.slice(0, 4).map((feature) => (
              <div key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </section>
        ) : null}

        <nav className="pd__pager" data-settle>
          {prevProject ? <Link href={href(prevProject)}>← {prevProject.title.split(" – ")[0]}</Link> : <span />}
          {nextProject ? <Link href={href(nextProject)}>{nextProject.title.split(" – ")[0]} →</Link> : null}
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
