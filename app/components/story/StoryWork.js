"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROJECTS } from "@/lib/siteData";
import { STORY, BLURBS, ORDER } from "./content";
import Tilt3D from "./Tilt3D";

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
  const cfRefs = useRef([]);
  const [active, setActive] = useState(0);

  const syncCoverflow = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const railRect = rail.getBoundingClientRect();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anchorX = isRTL
      ? railRect.right - railRect.width * 0.28
      : railRect.left + railRect.width * 0.28;
    const span = Math.max(railRect.width * 0.62, 320);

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

      const cfNode = cfRefs.current[index];
      if (!cfNode) return;

      if (reduce) {
        cfNode.style.setProperty("--cf", "0");
        cfNode.style.setProperty("--cf-abs", "0");
        return;
      }

      const cardCenter = rect.left + rect.width * 0.5;
      const raw = (cardCenter - anchorX) / span;
      const clamped = Math.max(-1.25, Math.min(1.25, raw));
      cfNode.style.setProperty("--cf", clamped.toFixed(4));
      cfNode.style.setProperty("--cf-abs", Math.min(1, Math.abs(clamped)).toFixed(4));
    });

    setActive(best);
  }, [isRTL]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          syncCoverflow();
        });
      }
    };

    onScroll();
    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [syncCoverflow]);

  const goTo = (index) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const card = cardRefs.current[clamped];
    if (card) card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  return (
    <>
      <section className="s-band" aria-labelledby="chapter-work">
        <div className="s-band__spotlight" aria-hidden="true" />
        <span className="s-band__num" aria-hidden="true" data-scroll-3d="band-num">
          01
        </span>
        <div className="s-band__inner" data-scroll-3d="band">
          <p className="s-eyebrow s-eyebrow--ink" id="chapter-work" data-aos="vital-blur">
            {copy.work.eyebrow}
          </p>
          <h2 className="s-band__title">
            <span className="s-band__small" data-scroll-3d="kinetic-a">
              {copy.work.bandSmall}
            </span>
            <span className="s-band__big" data-scroll-3d="kinetic-b">
              {copy.work.bandBig}
            </span>
          </h2>
          <p className="s-band__note" data-aos="vital-blur" data-aos-delay="150">
            {copy.work.lead}
          </p>
        </div>
      </section>

      <section className="s-section" id="work">
        <div className="s-shell">
          <div className="s-section__head">
            <div>
              <p className="s-eyebrow" data-aos="vital-blur">{copy.work.eyebrow}</p>
              <h2 className="s-h2 s-mask">
                <span data-aos="vital-mask" data-aos-delay="100">{copy.work.title}</span>
              </h2>
            </div>
            <div className="s-controls" data-aos="vital-blur" data-aos-delay="150">
              <span className="s-controls__count" aria-live="polite">
                {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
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

          <div className="s-rail-stage" data-scroll-3d="plane">
            <div className="s-rail" ref={railRef} data-lenis-prevent>
              {projects.map((project, index) => (
                <div
                  className="s-card-wrap"
                  key={project.id}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  data-aos="vital-card"
                  data-aos-delay={String(Math.min(index, 3) * 100)}
                >
                  <div
                    className={`s-card-cf${index === active ? " is-focal" : ""}`}
                    ref={(node) => {
                      cfRefs.current[index] = node;
                    }}
                  >
                    <Tilt3D as="article" className="s-card" maxTilt={6} scale={1.015}>
                      <Link
                        className="s-card__media"
                        href={`/projects/${project.slug || project.id}`}
                        data-aos="vital-clip"
                        data-aos-duration="1150"
                        data-aos-delay={String(Math.min(index, 3) * 100)}
                      >
                        {project.image ? (
                          <Image src={project.image} alt={shortTitle(project.title)} fill sizes="(max-width: 860px) 82vw, 40vw" />
                        ) : (
                          /* no screenshot yet: the card carries the name typographically */
                          <span className="s-card__type" aria-hidden="true">
                            <span>{shortTitle(project.title)}</span>
                            <span className="s-card__typeCat">{project.category}</span>
                          </span>
                        )}
                      </Link>
                      <div className={`s-card__body${project.image ? " s-card__body--cover" : ""}`}>
                        {project.image ? null : (
                          <>
                            <div className="s-card__top">
                              <span className="s-card__num">{String(index + 1).padStart(2, "0")}</span>
                              <span className="s-card__cat">{project.category}</span>
                            </div>
                            <h3 className="s-card__title">{shortTitle(project.title)}</h3>
                            <p className="s-card__blurb">{blurbs[project.slug]}</p>
                          </>
                        )}
                        {project.image ? (
                          <h3 className="s-card__name">{shortTitle(project.title)}</h3>
                        ) : null}
                        <p className="s-card__stack">{project.technologies.slice(0, 5).join(" · ")}</p>
                        <div className="s-card__links">
                          {project.liveLink ? (
                            <a href={project.liveLink} target="_blank" rel="noopener">
                              {copy.work.live} ↗
                            </a>
                          ) : null}
                          {project.githubLink ? (
                            <a href={project.githubLink} target="_blank" rel="noopener">
                              {copy.work.code} ↗
                            </a>
                          ) : null}
                          <Link href={`/projects/${project.slug || project.id}`}>{copy.work.case} →</Link>
                        </div>
                      </div>
                    </Tilt3D>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="s-progress" aria-hidden="true" data-aos="vital-line" data-aos-duration="1200">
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
