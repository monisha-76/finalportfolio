import React, { useState } from 'react';
import {
  BookOpen,
  Cloud,
  Code2,
  Database,
  FlaskConical,
  Layers,
  Network,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { skillCategories, skillGroups } from '../data/portfolio.js';

const iconMap = {
  Code2,
  Layers,
  ShieldCheck,
  Database,
  FlaskConical,
  Cloud,
  Wrench,
  Network,
  BookOpen,
};

export default function Skills() {
  const [activeCat, setActiveCat] = useState('all');

  const visibleGroups =
    activeCat === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.category === activeCat);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-10 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
            03 / Tech Stack
          </span>
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">Technical Skills</h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Full-stack development, automated testing, cloud infrastructure, and core computer science fundamentals.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="reveal mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {skillCategories.map((cat) => {
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCat(cat.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border-teal-500 bg-teal-500 text-white shadow-md shadow-teal-500/20 dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950'
                    : 'border-slate-200 bg-white/80 text-slate-600 hover:border-teal-400 hover:text-slate-900 dark:border-slate-800 dark:bg-slatecard/80 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <article
                key={group.title}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-lg shadow-slate-900/5 transition hover:border-teal-500/40 dark:border-slate-800/80 dark:bg-slatecard/75 dark:shadow-black/25 dark:hover:border-teal-400/40"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-500/10 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="text-base font-bold">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
