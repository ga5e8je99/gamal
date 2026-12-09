"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROFILE } from "@/lib/siteData";

const SERVICES = {
  en: [
    {
      title: "Full-stack web applications",
      note: "Next.js and React on the front, Node and PostgreSQL behind, built to run in production.",
    },
    {
      title: "APIs and databases",
      note: "REST endpoints, data models, authentication and the deployment around them.",
    },
    {
      title: "Design to code",
      note: "Figma files turned into responsive, accessible pages that match the design.",
    },
  ],
  ar: [
    {
      title: "تطبيقات ويب متكاملة",
      note: "Next.js و React في الواجهة، و Node و PostgreSQL في الخلف، مبنية للعمل الفعلي.",
    },
    {
      title: "واجهات API وقواعد بيانات",
      note: "نقاط REST، ونماذج بيانات، ومصادقة، والنشر الذي يحيط بها.",
    },
    {
      title: "من التصميم إلى الكود",
      note: "تحويل ملفات Figma إلى صفحات متجاوبة وسهلة الوصول مطابقة للتصميم.",
    },
  ],
};

export default function WorkWithMe() {
  const { t, language } = useLanguage();
  const services = SERVICES[language] || SERVICES.en;
  const whatsapp = `https://wa.me/${INITIAL_PROFILE.whatsapp.replace(/[^\d]/g, "")}`;

  return (
    <section className="section" id="clients">
      <div className="wrap">
        <p className="eyebrow">{t("quiet.clientsEyebrow", "For clients")}</p>
        <h2>{t("quiet.clientsTitle", "What I take on")}</h2>
        <p className="lede">
          {t(
            "quiet.clientsIntro",
            "If you need a site, an internal tool or a dashboard built, I take it from scope to launch: discovery, a plan, weekly builds, then handover."
          )}
        </p>

        <div className="rows" style={{ marginTop: "32px" }}>
          {services.map((service) => (
            <div className="row" key={service.title}>
              <div>
                <h3>{service.title}</h3>
                <p className="row__note">{service.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="actions">
          <a className="btn btn--accent" href={`mailto:${INITIAL_PROFILE.email}`}>
            {t("quiet.clientsCta", "Tell me about your project")}
          </a>
          <a className="btn" href={whatsapp} target="_blank" rel="noreferrer">
            {t("contact.whatsappChat", "WhatsApp")}
          </a>
          <span className="small">{t("contact.repliesWithin", "Typically replies within 24 hours")}</span>
        </div>
      </div>
    </section>
  );
}
