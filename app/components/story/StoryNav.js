"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "./content";
import { logoIntroWillPlay } from "./logoIntroState";

const Arrow = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function StoryNav() {
  const { language, toggleLanguage } = useLanguage();
  const copy = STORY[language] || STORY.en;
  const [intro] = useState(() => logoIntroWillPlay());
  const [solid, setSolid] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const span = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(span > 0 ? Math.min(1, Math.max(0, window.scrollY / span)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={`s-nav${solid ? " is-solid" : ""}`}>
      <span
        className="s-nav__progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="s-nav__bar">
        <a
          className="s-nav__mark"
          href="#top"
          aria-label="Gamal Ahmed"
          data-intro={intro ? "on" : undefined}
        >
          <Image src="/logo-emblem.webp" alt="" width={384} height={368} sizes="42px" priority />
        </a>
        <nav className="s-nav__links" aria-label="Sections">
          <a href="#work">{copy.nav.work}</a>
          <a href="#about">{copy.nav.about}</a>
          <a href="#experience">{copy.nav.experience}</a>
          <a href="#contact">{copy.nav.contact}</a>
        </nav>
        <div className="s-nav__side">
          <button type="button" className="s-nav__pill" onClick={toggleLanguage}>
            {copy.nav.lang}
          </button>
          <a className="s-nav__pill s-nav__cv" href={CONTACT.cv} target="_blank" rel="noopener">
            {copy.nav.cv}
            <Arrow size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}
