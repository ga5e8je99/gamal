"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { STORY } from "./content";

const SECTIONS = [
  { id: "top", num: "00" },
  { id: "work", num: "01" },
  { id: "about", num: "02" },
  { id: "experience", num: "03" },
  { id: "clients", num: "04" },
  { id: "contact", num: "05" },
];

export default function StoryChapterRail() {
  const { language } = useLanguage();
  const copy = STORY[language] || STORY.en;
  const [activeId, setActiveId] = useState("top");

  const labels = [
    language === "ar" ? "البداية" : "Top",
    copy.strip[0]?.label || "Work",
    copy.strip[1]?.label || "About",
    copy.strip[2]?.label || "Record",
    copy.strip[3]?.label || "Clients",
    copy.strip[4]?.label || "Contact",
  ];

  useEffect(() => {
    let rafId = 0;

    const sync = () => {
      rafId = 0;
      const anchor = window.innerHeight * 0.42;
      let current = "top";
      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = SECTIONS[i].id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside className="s-chaprail" aria-label={copy.hero.stripLabel}>
      {SECTIONS.map((sec, i) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`s-chaprail__item${active ? " is-active" : ""}`}
            aria-current={active ? "true" : undefined}
          >
            <span className="s-chaprail__label">{labels[i]}</span>
            <span className="s-chaprail__num">{sec.num}</span>
            <span className="s-chaprail__tick" aria-hidden="true" />
          </a>
        );
      })}
    </aside>
  );
}
