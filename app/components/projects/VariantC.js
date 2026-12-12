"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "@/app/components/story/useAOS";
import SiteNav from "@/app/components/site/SiteNav";
import SiteFooter from "@/app/components/quiet/SiteFooter";
import { useSettle, splitTitle, subtitleOf } from "./useSettle";

// C · Visual-first. A full-bleed cover with the name over it, then one
// statement per screen carrying the story, details kept to short blocks.
export default function VariantC({ project, prevProject, nextProject }) {
  const { dict, language } = useLanguage();
  const labels = dict.projectDetail;
  const [lead, accent] = splitTitle(project.title);
  const subtitle = subtitleOf(project.title);
  const href = (item) => `/projects/${item.slug || item.id}?v=c`;

  useAOS([language, project.id]);
  useSettle([language, project.id]);

  return (
    <div className="pv pv-c" dir={language === "ar" ? "rtl" : "ltr"}>
      <SiteNav />

      <main>
        <section className="pv-c__cover">
          {project.image ? (
            <div className="pv-c__coverArt">
              <Image src={project.image} alt="" fill sizes="100vw" priority />
            </div>
          ) : null}
          <div className="pv-c__coverVeil" aria-hidden="true" />
          <div className="pv-c__coverInner">
            <p className="pv-c__eyebrow">{project.category}</p>
            <h1>
              {lead} {accent ? <em>{accent}</em> : null}
            </h1>
            <p className="pv-c__sub">{subtitle || project.tagline}</p>
            <div className="pv-c__coverLinks">
              {project.liveLink ? (
                <a className="pv-c__btn" href={project.liveLink} target="_blank" rel="noreferrer">
                  {labels.liveDemo} ↗
                </a>
              ) : null}
              {project.githubLink ? (
                <a className="pv-c__btn pv-c__btn--ghost" href={project.githubLink} target="_blank" rel="noreferrer">
                  {labels.sourceCode} ↗
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <section className="pv-c__statement" data-settle>
          <p className="pv-c__kicker">{labels.theChallenge}</p>
          <p className="pv-c__big">{project.problem}</p>
        </section>

        <section className="pv-c__statement" data-settle>
          <p className="pv-c__kicker">{labels.theSolution}</p>
          <p className="pv-c__big">{project.solution}</p>
        </section>

        <section className="pv-c__statement" data-settle>
          <p className="pv-c__kicker">{labels.measurableOutcome}</p>
          <p className="pv-c__big">{project.impact}</p>
        </section>

        <section className="pv-c__blocks">
          <div data-settle>
            <p className="pv-c__kicker">{labels.myRole}</p>
            <p>{project.role}</p>
          </div>
          <div data-settle>
            <p className="pv-c__kicker">{labels.techStack}</p>
            <p>{(project.technologies || []).join(" · ")}</p>
          </div>
          <div data-settle>
            <p className="pv-c__kicker">{labels.timeline}</p>
            <p>{project.duration} · {project.client}</p>
          </div>
        </section>

        {project.features?.length ? (
          <section className="pv-c__features" data-settle>
            {project.features.slice(0, 4).map((feature) => (
              <div key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </section>
        ) : null}

        <nav className="pv-c__pager" data-settle>
          {prevProject ? <Link href={href(prevProject)}>← {prevProject.title.split(" – ")[0]}</Link> : <span />}
          {nextProject ? <Link href={href(nextProject)}>{nextProject.title.split(" – ")[0]} →</Link> : null}
        </nav>
      </main>

      <SiteFooter />
    </div>
  );
}
