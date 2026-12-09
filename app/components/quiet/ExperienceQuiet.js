"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

const CONTENT = {
  en: {
    roles: [
      {
        title: "Independent / Freelance Full-Stack Developer",
        org: "Self-employed",
        when: "Nov 2022 – Present",
        note: "Client and product work. Lead architect of Masar ERP, a multi-tenant ERP platform, Jun – Nov 2026.",
      },
      {
        title: "Software Engineer",
        org: "FXENGIN",
        when: "Jun 2026 – Nov 2026",
        note: "Bilingual payment mini app, employee ID card generator, and attendance tooling.",
      },
    ],
    education: [
      {
        title: "B.Sc. Computers & Informatics",
        org: "Suez Canal University",
        when: "2020 – 2025",
        note: "Ismailia, Egypt",
      },
    ],
  },
  ar: {
    roles: [
      {
        title: "مطور متكامل مستقل",
        org: "عمل حر",
        when: "نوفمبر 2022 – الآن",
        note: "أعمال لعملاء ومنتجات. المهندس المعماري الرئيسي لنظام Masar ERP، منصة ERP متعددة المستأجرين، يونيو – نوفمبر 2026.",
      },
      {
        title: "مهندس برمجيات",
        org: "FXENGIN",
        when: "يونيو 2026 – نوفمبر 2026",
        note: "تطبيق دفع ثنائي اللغة، ومولّد بطاقات هوية للموظفين، وأداة حضور وانصراف.",
      },
    ],
    education: [
      {
        title: "بكالوريوس الحاسبات والمعلومات",
        org: "جامعة قناة السويس",
        when: "2020 – 2025",
        note: "الإسماعيلية، مصر",
      },
    ],
  },
};

export default function ExperienceQuiet() {
  const { t, language } = useLanguage();
  const content = CONTENT[language] || CONTENT.en;

  return (
    <section className="section" id="experience">
      <div className="wrap">
        <p className="eyebrow">{t("quiet.experienceEyebrow", "Experience & education")}</p>
        <h2>{t("quiet.experienceTitle", "Where I have worked")}</h2>

        <div className="cols">
          <div className="rows">
            {content.roles.map((role) => (
              <div className="row" key={role.title}>
                <div>
                  <h3>{role.title}</h3>
                  <p className="row__sub">{role.org}</p>
                  <p className="row__note">{role.note}</p>
                </div>
                <span className="row__meta">{role.when}</span>
              </div>
            ))}
          </div>

          <div className="rows">
            {content.education.map((item) => (
              <div className="row" key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p className="row__sub">{item.org}</p>
                  <p className="row__note">{item.note}</p>
                </div>
                <span className="row__meta">{item.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="actions">
          <a className="btn" href={INITIAL_PROFILE.resumeUrl} download>
            {t("quiet.cvLong", "Download CV (PDF)")}
          </a>
        </div>
      </div>
    </section>
  );
}
