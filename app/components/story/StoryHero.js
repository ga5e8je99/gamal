"use client";

import dynamic from "next/dynamic";
import TypingLine from "./TypingLine";
import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";
import TechMarquee from "./TechMarquee";

const HeroWaves3D = dynamic(() => import("./HeroWaves3D"), {
  ssr: false,
  loading: () => null,
});

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function StoryHero() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-hero" id="top">
      <div className="s-hero__backdrop" aria-hidden="true">
        <div className="s-hero__glow s-hero__glow--one" />
        <div className="s-hero__glow s-hero__glow--two" />
        <HeroWaves3D />
        <div className="s-hero__vignette" />
      </div>

      <div className="s-hero__inner" data-scroll-3d="hero">
        <div className="s-hero__meta">
          <span className="s-hero__status">
            <span className="s-dot" />
            <span>{copy.hero.avail}</span>
          </span>
          <span className="s-hero__eyebrow-meta">{copy.hero.eyebrow}</span>
        </div>

        <h1 className="s-hero__title">
          <span className="s-hero__line">{copy.hero.titleA}</span>
          <span className="s-hero__line s-hero__title-accent">
            <TypingLine text={copy.hero.titleB} />
          </span>
        </h1>

        <div className="s-hero__bottom">
          <p className="s-hero__intro">{copy.hero.intro}</p>

          <div className="s-hero__right">
            <div className="s-hero__actions">
              <a className="s-btn" href="#work">
                <span>{copy.hero.cta}</span>
                <Arrow />
              </a>
              <a className="s-btn s-btn--ghost" href={CONTACT.cv} target="_blank" rel="noopener">
                <span>{copy.hero.cvCard}</span>
                <Arrow />
              </a>
            </div>

            <dl className="s-hero__metrics">
              {copy.hero.metrics.map((metric) => (
                <div className="s-hero__metric" key={metric.label}>
                  <dt>{metric.val}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <TechMarquee />
    </section>
  );
}
