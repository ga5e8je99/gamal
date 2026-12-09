"use client";

import { useEffect } from "react";
import StoryNav from "./StoryNav";
import StoryHero from "./StoryHero";
import StoryWork from "./StoryWork";
import StoryAbout from "./StoryAbout";
import StoryExperience from "./StoryExperience";
import StoryClients from "./StoryClients";
import StoryContact from "./StoryContact";
import StoryFooter from "./StoryFooter";

export default function StoryPage() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".s-page [data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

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
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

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
