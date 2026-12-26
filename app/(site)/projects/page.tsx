import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research and engineering in BEV perception, SLAM, and 3D reconstruction.",
};

export default function ProjectsPage() {
  return (
    <div className="container max-w-6xl pb-12">
      <header className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Research &amp; engineering
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Selected work in perception, localization, and 3D scene reconstruction for robotics and autonomous driving.
        </p>
      </header>

      <div className="mx-auto mt-8 grid max-w-5xl items-stretch gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            id={project.id}
            key={project.id}
            className="scroll-mt-28 rounded-2xl border border-slate-200 bg-card p-6 shadow-sm dark:border-slate-800 sm:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-sm text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                {project.category}
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight">{project.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground">{project.description}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.details}</p>
            <ul aria-label={`${project.title} topics`} className="mt-5 flex flex-wrap gap-2">
              {project.topics.map((topic) => (
                <li key={topic} className="rounded-full border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                  {topic}
                </li>
              ))}
            </ul>
            {project.resource && (
              <a
                href={project.resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-1 text-sm font-semibold underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-amber-300"
              >
                {project.resource.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
