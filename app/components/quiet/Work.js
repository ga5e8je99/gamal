"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { INITIAL_PROJECTS } from "@/lib/siteData";

const ORDER = [
  "masar-erp",
  "sky-3d-weather",
  "pizzahouse-delivery",
  "jobmatch-ai-resume",
  "event-reservation-dashboard",
  "bookstore-platform",
];

const shortTitle = (title) => title.split(" – ")[0];

const BLURBS = {
  en: {
    "masar-erp":
      "Multi-tenant ERP with double-entry accounting, inventory under row-level locking, and executive analytics.",
    "sky-3d-weather":
      "A 3D globe for world weather with live forecasts, built on Three.js and the OpenWeather API.",
    "pizzahouse-delivery":
      "Pizza ordering and delivery: topping customisation, a cart that survives reloads, fast checkout.",
    "jobmatch-ai-resume":
      "A resume analyser that scores a CV against ATS criteria and exports an ATS-friendly PDF.",
    "event-reservation-dashboard":
      "Event ticketing dashboard: quota tracking, QR check-in and revenue analytics.",
    "bookstore-platform":
      "Bookstore demo: 36-book catalogue, bag, JWT accounts, and a checkout that saves the order.",
  },
  ar: {
    "masar-erp":
      "نظام ERP متعدد المستأجرين: دفتر أستاذ مزدوج، ومخزون بأقفال تزامن، ولوحات تحليلات تنفيذية.",
    "sky-3d-weather":
      "كرة أرضية ثلاثية الأبعاد لطقس العالم مع توقعات فورية، مبنية على Three.js و OpenWeather.",
    "pizzahouse-delivery":
      "تطبيق طلب وتوصيل بيتزا: تخصيص المكونات، وسلة تبقى بعد إعادة التحميل، وإتمام طلب سريع.",
    "jobmatch-ai-resume":
      "أداة تحلل السيرة الذاتية مقابل معايير ATS وتصدر نسخة PDF متوافقة معها.",
    "event-reservation-dashboard":
      "لوحة إدارة تذاكر الفعاليات: تتبع الحصص، وتسجيل حضور بـ QR، وتحليلات الإيرادات.",
    "bookstore-platform":
      "متجر كتب تجريبي: 36 كتابًا، وسلة، وحسابات JWT، وإتمام طلب يحفظ الطلب في قاعدة البيانات.",
  },
};

export default function Work() {
  const { t, language } = useLanguage();
  const blurbs = BLURBS[language] || BLURBS.en;
  const projects = ORDER.map((slug) =>
    INITIAL_PROJECTS.find((project) => project.slug === slug)
  ).filter(Boolean);

  return (
    <section className="section" id="work">
      <div className="wrap">
        <p className="eyebrow">{t("quiet.workEyebrow", "Selected work")}</p>
        <h2>{t("quiet.workTitle", "Six projects, live or with the code open")}</h2>

        <div className="work">
          {projects.map((project, index) => {
            const href = `/projects/${project.slug || project.id}`;
            return (
              <article className="work-item" key={project.id}>
                <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
                <Image
                  className="thumb"
                  src={project.image}
                  alt=""
                  width={148}
                  height={96}
                />
                <div>
                  <div className="work-head">
                    <h3>
                      <Link href={href}>{shortTitle(project.title)}</Link>
                    </h3>
                    <div className="work-links">
                      {project.liveLink ? (
                        <a href={project.liveLink} target="_blank" rel="noreferrer">
                          {t("portfolio.liveDemo", "Live")} ↗
                        </a>
                      ) : null}
                      {project.githubLink ? (
                        <a href={project.githubLink} target="_blank" rel="noreferrer">
                          {t("portfolio.code", "Code")} ↗
                        </a>
                      ) : null}
                      <Link href={href}>{t("portfolio.caseStudy", "Case study")} →</Link>
                    </div>
                  </div>
                  <p className="work-desc">{blurbs[project.slug] || project.description}</p>
                  <p className="tech">
                    {(project.technologies || []).slice(0, 5).join(" · ")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
