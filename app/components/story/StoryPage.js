"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { useAOS } from "./useAOS";
import { useScroll3D } from "./useScroll3D";
import SiteNav from "@/app/components/site/SiteNav";
import StoryChapterRail from "./StoryChapterRail";
import StoryHero from "./StoryHero";
import StoryWork from "./StoryWork";
import StoryAbout from "./StoryAbout";
import StoryExperience from "./StoryExperience";
import StoryClients from "./StoryClients";
import StoryContact from "./StoryContact";
import StoryFooter from "./StoryFooter";

export default function StoryPage() {
  const { language } = useLanguage();

  useAOS([language]);
  useScroll3D([language]);

  useEffect(() => {
    const page = document.querySelector(".s-page");
    const settle = window.setTimeout(() => page && page.classList.add("is-settled"), 1800);

    return () => {
      window.clearTimeout(settle);
    };
  }, [language]);

  return (
    <div className="s-page">
      <SiteNav />
      <StoryChapterRail />
      <main className="s-main">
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
