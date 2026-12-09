"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";

const THUMBS = [
  "/projectImage/masar-erp.webp",
  "/profile.webp",
  "/projectImage/jobMatch.webp",
  "/projectImage/pizza.webp",
  "/projectImage/sky.webp",
];

const TARGETS = ["#work", "#about", "#experience", "#clients", "#contact"];

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function StoryHero() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;

  return (
    <section className="s-hero" id="top">
      <div className="s-hero__media" aria-hidden="true" />
      <div className="s-hero__veil" aria-hidden="true" />

      <div className="s-hero__inner">
        <div className="s-hero__copy">
          <p className="s-eyebrow s-eyebrow--ink s-hero__eyebrow">{copy.hero.eyebrow}</p>
          <h1 className="s-hero__title">
            {copy.hero.titleA}
            <br />
            {copy.hero.titleB}
          </h1>
          <p className="s-hero__intro">{copy.hero.intro}</p>
          <div className="s-hero__actions">
            <a className="s-btn" href="#work">
              {copy.hero.cta}
            </a>
            <a className="s-round" href="#work" aria-label={copy.hero.cta}>
              <Arrow />
            </a>
          </div>
        </div>

        <div className="s-hero__aside">
          <div className="s-card-mini">
            <div className="s-card-mini__row">
              <span>{copy.hero.avail}</span>
              <span className="s-dot" />
            </div>
            <div className="s-card-mini__row">{copy.hero.base}</div>
            <a className="s-card-mini__row s-card-mini__row--link" href={CONTACT.cv} target="_blank" rel="noopener">
              <span>{copy.hero.cvCard}</span>
              <Arrow />
            </a>
          </div>
        </div>
      </div>

      <div className="s-strip">
        <div className="s-strip__rail">
          {copy.strip.map((item, index) => (
            <a className="s-strip__item" href={TARGETS[index]} key={item.num}>
              <span className="s-strip__thumb">
                <Image src={THUMBS[index]} alt="" fill sizes="60px" />
              </span>
              <span className="s-strip__meta">
                <span className="s-strip__num">{item.num}</span>
                <span className="s-strip__label">{item.label}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
