"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import StoryNav from "./StoryNav";
import StoryHero from "./StoryHero";
import StoryWork from "./StoryWork";
import StoryAbout from "./StoryAbout";
import StoryExperience from "./StoryExperience";
import StoryClients from "./StoryClients";
import StoryContact from "./StoryContact";
import StoryFooter from "./StoryFooter";

// The reveal is an enhancement, never a requirement. Content renders visible;
// an element is only hidden once we know we can observe it and it is below the
// fold. Anything already on screen, anything after a jump to an anchor, and
// anything the observer never gets to stays visible.
export default function StoryPage() {
  const { language } = useLanguage();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".s-page [data-reveal]"));
    if (!nodes.length) return undefined;

    const show = (node) => {
      node.classList.remove("s-armed");
      node.classList.add("is-in");
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(show);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    const fold = window.innerHeight * 0.92;
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      const onScreen = rect.top < fold && rect.bottom > 0;
      if (onScreen) {
        show(node);
      } else {
        node.classList.add("s-armed");
        observer.observe(node);
      }
    });

    // A link that points at a section, or a restored scroll position, must show
    // its content even if the observer has not run yet.
    const revealAll = () => nodes.forEach(show);
    if (window.location.hash) window.setTimeout(revealAll, 120);
    window.addEventListener("hashchange", revealAll);

    // Last resort: if anything is still armed after the observer has had time
    // to settle, show it rather than leave a blank screen.
    const failsafe = window.setTimeout(() => {
      nodes.forEach((node) => {
        if (node.classList.contains("s-armed") && !node.classList.contains("is-in")) {
          const rect = node.getBoundingClientRect();
          if (rect.top < window.innerHeight) show(node);
        }
      });
    }, 3000);

    // The hero entrance is pure CSS. Once it has had time to finish, drop the
    // animation so no element can be stuck at its first keyframe.
    const page = document.querySelector(".s-page");
    const settle = window.setTimeout(() => page && page.classList.add("is-settled"), 1800);

    const media = document.querySelector(".s-hero__media");
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        if (media) media.style.transform = `scale(1.02) translate3d(0, ${y * 0.12}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
      window.clearTimeout(settle);
      window.removeEventListener("hashchange", revealAll);
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [language]);

  return (
    <div className="s-page">
      <StoryNav />
      <main>
        <StoryHero />
        <StoryWork />
        <StoryAbout />
        <StoryExperience />
        <StoryClients />
        <StoryContact />
      </main>
      <StoryFooter />
    </div>
  );
}
