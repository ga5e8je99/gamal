"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

export default function SiteHeader() {
  const { dict, t, toggleLanguage } = useLanguage();

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          {dict.hero.name} <span>· {t("quiet.roleShort", "Full-Stack Web Developer")}</span>
        </Link>
        <nav className="nav">
          <a href="#work">{t("quiet.navWork", "Work")}</a>
          <a href="#about">{t("quiet.navAbout", "About")}</a>
          <a href="#experience">{t("quiet.navExperience", "Experience")}</a>
          <a href="#contact">{t("quiet.navContact", "Contact")}</a>
          <a href={INITIAL_PROFILE.resumeUrl} download>
            {t("quiet.cv", "CV")}
          </a>
          <button type="button" className="lang" onClick={toggleLanguage}>
            {dict.nav.langSwitch}
          </button>
        </nav>
      </div>
    </header>
  );
}
