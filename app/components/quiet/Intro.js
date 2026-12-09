"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

export default function Intro() {
  const { dict, t } = useLanguage();

  return (
    <section className="section section--first" id="top">
      <div className="wrap">
        <div className="intro">
          <div>
            <p className="eyebrow">{t("quiet.eyebrow", "Full-Stack Web Developer · Cairo, Egypt")}</p>
            <h1>{dict.hero.name}</h1>
            <p className="lede">
              {t(
                "quiet.introLine",
                "I build web applications end to end: Next.js and React on the front, Node and PostgreSQL behind. Most of my work is ERP, e-commerce and admin dashboards."
              )}
            </p>

            <div className="actions">
              <a className="btn btn--accent" href="#work">
                {t("hero.viewWork", "View my work")}
              </a>
              <a className="btn" href={INITIAL_PROFILE.resumeUrl} download>
                {t("quiet.cvLong", "Download CV (PDF)")}
              </a>
              <a className="btn btn--quiet" href={`mailto:${INITIAL_PROFILE.email}`}>
                {INITIAL_PROFILE.email}
              </a>
            </div>

            <div className="intro__facts">
              <span>
                <i className="dot" />
                {t("hero.badge", "Available for work")}
              </span>
              <span>{t("quiet.factYears", "4+ years building for the web")}</span>
              <span>{t("quiet.factProjects", "20+ projects delivered")}</span>
              <span>{t("quiet.factBase", "Cairo, Egypt · works remotely")}</span>
            </div>
          </div>

          <Image
            className="portrait"
            src="/gamalImage.webp"
            alt="Gamal Ahmed"
            width={208}
            height={208}
            priority
          />
        </div>
      </div>
    </section>
  );
}
