import React from 'react';
import { Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-slate-200/80 bg-slate-100/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0b1220]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
            04 / Experience
          </span>
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
            Professional Experience
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Hands-on internship experience shipping full-stack products, automated tests, and cloud-ready deployments.
          </p>
        </div>

        <div className="relative space-y-6 pl-8 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-0.5 before:bg-gradient-to-b before:from-teal-400 before:via-indigo-400 before:to-transparent">
          {experiences.map((exp) => (
            <article key={`${exp.company}-${exp.period}`} className="reveal relative">
              <span
                className="absolute -left-8 top-7 h-5 w-5 rounded-full border-[3px] border-teal-500 bg-slate-100 shadow-[0_0_0_5px_rgba(45,212,191,0.16)] dark:border-teal-400 dark:bg-[#0b1220]"
                aria-hidden="true"
              />

              <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 sm:p-7 dark:border-slate-800/80 dark:bg-slatecard/85 dark:shadow-black/30">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-400">
                      <Briefcase className="h-4 w-4" />
                      <span>{exp.company}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-400/15 dark:text-indigo-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mb-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="relative pl-4">
                      <span className="absolute left-0 font-bold text-teal-500 dark:text-teal-400">
                        ▸
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
