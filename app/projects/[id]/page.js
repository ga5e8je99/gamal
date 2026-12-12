import { notFound } from "next/navigation";
import { INITIAL_PROJECTS } from "@/lib/siteData";
import ProjectDetailQuiet from "@/app/components/quiet/ProjectDetailQuiet";
import ProjectSwitcher from "@/app/components/projects/ProjectSwitcher";
import VariantA from "@/app/components/projects/VariantA";
import VariantB from "@/app/components/projects/VariantB";
import VariantC from "@/app/components/projects/VariantC";
import "@/app/project-variants.css";

export async function generateStaticParams() {
  const params = [];
  INITIAL_PROJECTS.forEach((proj) => {
    if (proj.id) params.push({ id: proj.id });
    if (proj.slug) params.push({ id: proj.slug });
    if (Array.isArray(proj.aliases)) {
      proj.aliases.forEach((alias) => params.push({ id: alias }));
    }
  });
  return params;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = INITIAL_PROJECTS.find(
    (p) => p.id === id || p.slug === id || (Array.isArray(p.aliases) && p.aliases.includes(id))
  );

  if (!project) {
    return {
      title: "Project Not Found | Gamal Ahmed",
      description: "The requested project could not be found."
    };
  }

  const title = `${project.title} | Gamal Ahmed`;
  const description = project.description || project.tagline;

  return {
    title,
    description,
    alternates: {
      canonical: `https://gamal-iota.vercel.app/projects/${project.slug || project.id}`
    },
    openGraph: {
      title,
      description,
      url: `https://gamal-iota.vercel.app/projects/${project.slug || project.id}`,
      type: "article",
      images: [
        {
          url: project.image || "/projectImage/image.webp",
          width: 1200,
          height: 630,
          alt: project.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [project.image || "/projectImage/image.webp"]
    }
  };
}

export default async function ProjectPage({ params, searchParams }) {
  const { id } = await params;
  const { v } = (await searchParams) || {};
  const variant = ["a", "b", "c"].includes(v) ? v : null;
  const projectIndex = INITIAL_PROJECTS.findIndex(
    (p) => p.id === id || p.slug === id || (Array.isArray(p.aliases) && p.aliases.includes(id))
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = INITIAL_PROJECTS[projectIndex];
  const prevProject =
    projectIndex > 0 ? INITIAL_PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < INITIAL_PROJECTS.length - 1
      ? INITIAL_PROJECTS[projectIndex + 1]
      : null;

  const props = { project, prevProject, nextProject };

  if (variant) {
    const Chosen = variant === "a" ? VariantA : variant === "b" ? VariantB : VariantC;
    return (
      <>
        <ProjectSwitcher current={variant} />
        <Chosen {...props} />
      </>
    );
  }

  return (
    <>
      <ProjectSwitcher current={null} />
      <ProjectDetailQuiet {...props} />
    </>
  );
}
