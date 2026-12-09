"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

const CONTENT = {
  en: {
    roles: [
      {
        title: "Lead Full-Stack Architect",
        org: "Masar ERP",
        when: "2024 – Present",
        note: "Multi-tenant ERP: double-entry ledger, inventory with row-level locking, and executive analytics.",
      },
      {
        title: "Freelance Full-Stack Developer",
        org: "Self-employed",
        when: "2020 – Present",
        note: "Web applications for clients, from first design through deployment.",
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
        title: "مهندس معماري ومطور متكامل",
        org: "نظام مسار ERP",
        when: "2024 – الآن",
        note: "نظام ERP متعدد المستأجرين: دفتر أستاذ مزدوج، مخزون بأقفال تزامن، ولوحات تحليلات تنفيذية.",
      },
      {
        title: "مطور متكامل مستقل",
        org: "عمل حر",
        when: "2020 – الآن",
        note: "تطبيقات ويب للعملاء، من أول تصميم حتى الإطلاق.",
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
