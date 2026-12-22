import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio.js';

export default function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
            05 / Selected Work
          </span>
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">Featured Projects</h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Live, deployed full-stack applications solving real coordination, security, and automation challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`reveal group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 shadow-xl shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-teal-500/40 dark:border-slate-800/80 dark:bg-slatecard/80 dark:shadow-black/35 dark:hover:border-teal-400/40 ${
                project.featured
                  ? 'lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.25fr]'
                  : 'flex flex-col'
              }`}
            >
              {/* Visual Banner */}
              <div
                className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br p-7 text-white ${project.bannerTheme} ${
                  project.featured ? 'min-h-[240px] lg:min-h-[320px]' : 'min-h-[190px]'
                }`}
              >
                <div className="banner-grid absolute inset-0" aria-hidden="true" />
                {project.featured && (
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-rose-300/35 shadow-[0_0_0_24px_rgba(251,113,133,0.1)]"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/75">
                    {project.index}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-white/80">
                    {project.bannerCaption}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                  {project.flowSteps.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 backdrop-blur-sm">
                        {step}
                      </span>
                      {idx < project.flowSteps.length - 1 && (
                        <ArrowRight className="h-3 w-3 text-white/60" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-indigo-600 dark:text-indigo-300">
                      {project.category}
                    </span>
                    <h3 className="mt-1 text-xl font-bold leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    Live
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-teal-500/20 transition hover:-translate-y-0.5 hover:shadow-teal-500/35 dark:from-teal-400 dark:to-sky-400 dark:text-slate-950"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
                  >
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
