"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { STORY, CONTACT } from "@/app/components/story/content";
import { logoIntroWillPlay } from "@/app/components/story/logoIntroState";

const SECTIONS = [
  { id: "work", key: "work" },
  { id: "about", key: "about" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" },
];

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Download = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// One header for the whole site: the home page and every project page render
// this same bar. It sits transparent over the hero and takes on a ground once
// the page scrolls, so it reads over the dark hero and over the case studies.
export default function SiteNav() {
  const { language, setLanguage } = useLanguage();
  const copy = STORY[language] || STORY.en;
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [intro] = useState(() => onHome && logoIntroWillPlay());
  const [solid, setSolid] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setSolid(window.scrollY > 24);

      const span = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(span > 0 ? Math.min(1, Math.max(0, window.scrollY / span)) : 0);

      if (!onHome) return;
      const anchor = window.innerHeight * 0.42;
      let current = "";
      SECTIONS.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= anchor) current = section.id;
      });
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    // the sections have not been measured before the first paint, so read
    // again once layout and fonts have settled
    const first = window.requestAnimationFrame(read);
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    return () => {
      window.cancelAnimationFrame(first);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
    };
  }, [onHome]);

  return (
    <header className={`site-nav${solid ? " is-solid" : ""}`}>
      <span
        className="site-nav__progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div className="site-nav__bar">
        <Link
          className="site-nav__mark"
          href="/"
          aria-label="Gamal Ahmed"
          data-intro={intro ? "on" : undefined}
        >
          <Image src="/logo-emblem.webp" alt="" width={384} height={368} sizes="40px" priority />
        </Link>

        <Link className="site-nav__id" href="/">
          <span className="site-nav__name">Gamal Ahmed</span>
          <span className="site-nav__role">{copy.nav.roleShort}</span>
        </Link>

        <nav className="site-nav__links" aria-label={copy.hero.stripLabel}>
          {SECTIONS.map((section, index) => (
            <Link
              key={section.id}
              href={onHome ? `#${section.id}` : `/#${section.id}`}
              className={active === section.id ? "is-active" : undefined}
              aria-current={active === section.id ? "true" : undefined}
            >
              <span className="site-nav__num">{String(index + 1).padStart(2, "0")}</span>
              <span className="site-nav__label">{copy.nav[section.key]}</span>
            </Link>
          ))}
        </nav>

        <div className="site-nav__actions">
          <div className="site-nav__lang" role="group" aria-label="Language">
            <button
              type="button"
              className={language === "en" ? "is-on" : undefined}
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
            <button
              type="button"
              lang="ar"
              className={language === "ar" ? "is-on" : undefined}
              aria-pressed={language === "ar"}
              onClick={() => setLanguage("ar")}
            >
              ع
            </button>
          </div>

          <a
            className="site-nav__cv"
            href={CONTACT.cv}
            target="_blank"
            rel="noopener"
            aria-label={copy.nav.cv}
          >
            <span className="site-nav__cv-label">{copy.nav.cv}</span>
            <span className="site-nav__cv-icon" aria-hidden="true">
              <Download />
            </span>
            <span className="site-nav__cv-arrow" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
