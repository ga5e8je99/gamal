"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

export default function SiteFooter() {
  const { dict, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>
          © {year} {dict.hero.name}
        </span>
        <span>{t("quiet.footerNote", "Cairo, Egypt · GMT+2")}</span>
      </div>
    </footer>
  );
}
