import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/projects-data";
import { SkillsIllustration } from "@/components/skills-illustration";

export function NowProfile() {
  return (
    <div className="not-prose space-y-10 sm:space-y-14">
      <section className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-amber-50 to-slate-100 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-400/10"
        />
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-12">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800 dark:border-emerald-900 dark:bg-slate-950/50 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Perception · mapping · simulation
            </p>
            <h2 className="mb-4 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Hi, I&apos;m Ray.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300 sm:text-xl">
              I connect <span className="font-semibold text-slate-950 dark:text-white">BEV perception, SLAM,</span> and{" "}
              <span className="font-semibold text-slate-950 dark:text-white">3D reconstruction for simulation</span>
              —from sensor observations to simulation-ready scenes.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              My applied mathematics master&apos;s research at Fudan spans geometric localization, neural scene
              representations, and dynamic reconstruction. I&apos;m open to collaborations in these fields.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/Ray_CV.pdf"
                download
                className="inline-flex h-11 items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Download CV
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="mailto:eleanor_chien@foxmail.com"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-slate-300 bg-white/70 px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:bg-slate-900"
              >
                Get in touch
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[250px]">
            <div className="absolute -inset-3 rotate-3 rounded-2xl border border-amber-300/70 dark:border-amber-200/20" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 shadow-xl dark:bg-slate-800">
              <Image
                src="/avatar.jpg"
                alt="Ray Qian"
                fill
                sizes="(max-width: 1024px) 200px, 250px"
                className="object-cover"
                priority
              />
              <div className="via-slate-950/45 absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-5 pb-5 pt-16 text-white">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/70">Currently</p>
                <p className="mt-1 font-semibold">BEV perception</p>
                <p className="text-sm text-white/75">6 months of experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
            How my work fits together
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Connected by spatial intelligence
          </h2>
        </div>
        <SkillsIllustration />
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
              Selected work
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Research &amp; engineering
            </h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:hover:border-amber-700 sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-sm text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                {project.resource && (
                  <a
                    href={project.resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-1 text-sm font-semibold text-foreground underline decoration-amber-400 decoration-2 underline-offset-4 transition-colors group-hover:text-amber-800 dark:group-hover:text-amber-300"
                  >
                    {project.resource.label}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </article>
            ))}
        </div>
      </section>
    </div>
  );
}
