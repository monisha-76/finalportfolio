import React from 'react';
import { ExternalLink, Flame } from 'lucide-react';
import { codingProfiles } from '../data/portfolio.js';

const accentStyles = {
  amber: {
    bar: 'from-amber-500 to-yellow-400',
    topLine: 'from-amber-500 to-yellow-300',
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    ratingText: 'text-amber-600 dark:text-amber-400',
    ring: 'hover:border-amber-400/60',
  },
  indigo: {
    bar: 'from-indigo-500 to-sky-400',
    topLine: 'from-indigo-500 to-sky-400',
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300',
    ratingText: 'text-indigo-600 dark:text-indigo-400',
    ring: 'hover:border-indigo-400/60',
  },
  teal: {
    bar: 'from-teal-500 to-sky-400',
    topLine: 'from-teal-400 to-sky-400',
    iconBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
    ratingText: 'text-teal-600 dark:text-teal-400',
    ring: 'hover:border-teal-400/60',
  },
};

export default function CodingProfiles() {
  return (
    <section
      id="coding"
      className="border-y border-slate-200/80 bg-slate-100/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0b1220]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
              02 / Competitive Programming
            </span>
            <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
              Coding Profiles &amp; Problem Solving
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              Consistent algorithmic practice across data structures, graphs, dynamic programming, greedy strategies, and timed rated contests.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
            <Flame className="h-4 w-4" />
            <span>800+ DSA Problems Solved</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {codingProfiles.map((cp) => {
            const style = accentStyles[cp.accent] || accentStyles.teal;
            return (
              <article
                key={cp.id}
                className={`reveal relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 transition duration-300 hover:-translate-y-1 dark:border-slate-800/80 dark:bg-slatecard/85 dark:shadow-black/35 ${style.ring}`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topLine}`}
                  aria-hidden="true"
                />

                {/* Top Header */}
                <div className="flex items-start justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-xl font-mono text-sm font-bold ${style.iconBg}`}
                    >
                      {cp.short}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{cp.platform}</h3>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {cp.badge}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-display text-2xl font-bold leading-none ${style.ratingText}`}>
                      {cp.rating}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {cp.ratingLabel}
                    </div>
                  </div>
                </div>

                {/* Rating Progress Bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${style.bar}`}
                    style={{ width: `${cp.progress}%` }}
                  />
                </div>

                {/* Stat Box */}
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                  <div>
                    <div className="font-display text-lg font-bold leading-tight">
                      {cp.statLeft.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {cp.statLeft.label}
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold leading-tight">
                      {cp.statRight.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {cp.statRight.label}
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cp.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {cp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-700/80 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {cp.url && (
                  <a
                    href={cp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-600 hover:underline dark:text-teal-400"
                  >
                    <span>View {cp.platform} Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
