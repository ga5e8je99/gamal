"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROJECTS } from "@/lib/siteData";
import { STORY, BLURBS, ORDER } from "./content";

const shortTitle = (title) => title.split(" – ")[0];

const Chevron = ({ back }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function StoryWork() {
  const { language, isRTL } = useLanguage();
  const copy = STORY[language] || STORY.en;
  const blurbs = BLURBS[language] || BLURBS.en;
  const projects = ORDER.map((slug) => INITIAL_PROJECTS.find((p) => p.slug === slug)).filter(Boolean);

  const railRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);

  const syncActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const railRect = rail.getBoundingClientRect();
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const dist = isRTL
        ? Math.abs(railRect.right - rect.right)
        : Math.abs(rect.left - railRect.left);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    setActive(best);
  }, [isRTL]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    rail.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      rail.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  const goTo = (index) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const card = cardRefs.current[clamped];
    if (card) card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <>
      <section className="s-band" aria-labelledby="chapter-work">
        <span className="s-band__num" aria-hidden="true">
          01
        </span>
        <div className="s-band__inner">
          <p className="s-eyebrow s-eyebrow--ink" id="chapter-work">
            {copy.work.eyebrow}
          </p>
          <h2 className="s-band__title">
            <span className="s-band__small">{copy.work.bandSmall}</span>
            <span className="s-band__big">{copy.work.bandBig}</span>
          </h2>
          <p className="s-band__note">{copy.work.lead}</p>
        </div>
      </section>

      <section className="s-section" id="work">
        <div className="s-shell">
          <div className="s-section__head" data-reveal>
            <div>
              <p className="s-eyebrow">{copy.work.eyebrow}</p>
              <h2 className="s-h2">{copy.work.title}</h2>
            </div>
            <div className="s-controls">
              <button
                type="button"
                className="s-round"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label={copy.work.prev}
              >
                <Chevron back />
              </button>
              <button
                type="button"
                className="s-round"
                onClick={() => goTo(active + 1)}
                disabled={active === projects.length - 1}
                aria-label={copy.work.next}
              >
                <Chevron />
              </button>
            </div>
          </div>

          <div className="s-rail" ref={railRef} data-reveal>
            {projects.map((project, index) => (
              <article
                className="s-card"
                key={project.id}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
              >
                <Link className="s-card__media" href={`/projects/${project.slug || project.id}`}>
                  <Image src={project.image} alt={shortTitle(project.title)} fill sizes="(max-width: 860px) 82vw, 40vw" />
                </Link>
                <div className="s-card__top">
                  <span className="s-card__num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="s-card__cat">{project.category}</span>
                </div>
                <h3 className="s-card__title">{shortTitle(project.title)}</h3>
                <p className="s-card__blurb">{blurbs[project.slug]}</p>
                <p className="s-card__stack">{project.technologies.slice(0, 5).join(" · ")}</p>
                <div className="s-card__links">
                  <a href={project.liveLink} target="_blank" rel="noopener">
                    {copy.work.live} ↗
                  </a>
                  <a href={project.githubLink} target="_blank" rel="noopener">
                    {copy.work.code} ↗
                  </a>
                  <Link href={`/projects/${project.slug || project.id}`}>{copy.work.case} →</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="s-progress" aria-hidden="true">
            <span
              className="s-progress__bar"
              style={{ width: `${((active + 1) / projects.length) * 100}%` }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
