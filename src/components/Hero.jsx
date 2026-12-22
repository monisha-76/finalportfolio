import React from 'react';
import { ArrowRight, Eye, Github, Linkedin, Trophy } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Hero({ onOpenResume }) {
  return (
    <section className="flex min-h-[calc(100vh-74px)] items-center py-14 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
        {/* Copy */}
        <div className="reveal">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 font-mono text-xs font-medium text-teal-700 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300">
            <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse-soft dark:bg-teal-400" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
            Hi, I’m{' '}
            <span className="bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-teal-300 dark:via-sky-400 dark:to-indigo-400">
              {profile.name}
            </span>
          </h1>

          <p className="mb-5 font-display text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-300">
            {profile.role}
          </p>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[1.05rem] dark:text-slate-400">
            B.Tech Information Technology student at{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Chennai Institute of Technology
            </strong>{' '}
            building secure, real-time web applications with MERN, Next.js, Docker, and AWS — backed by{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              800+ DSA problems
            </strong>{' '}
            and a{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              Top 10% LeetCode
            </strong>{' '}
            rating.
          </p>

          {/* CTAs */}
          <div className="mb-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:shadow-teal-500/40 dark:from-teal-400 dark:to-sky-400 dark:text-slate-950"
            >
              <Eye className="h-4 w-4" />
              <span>View Resume</span>
            </button>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slatecard/80 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Social Pills */}
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-mono text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 dark:border-slate-800 dark:bg-slatecard/80 dark:text-slate-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <Github className="h-4 w-4" />
              <span>{profile.githubLabel}</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-mono text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 dark:border-slate-800 dark:bg-slatecard/80 dark:text-slate-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <Linkedin className="h-4 w-4" />
              <span>{profile.linkedinLabel}</span>
            </a>
          </div>
        </div>

        {/* Portrait Visual */}
        <div className="reveal flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[360px] p-3">
            {/* Soft gradient halo frame */}
            <div
              className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-teal-400/50 via-indigo-400/35 to-transparent blur-[1px]"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/4.65] overflow-hidden rounded-[26px] border-2 border-white/60 bg-slate-200 shadow-2xl dark:border-white/15">
              <img
                src={profile.photoPath}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover object-[50%_14%] transition duration-500 hover:scale-[1.03]"
              />
            </div>

            {/* Floating badges */}
            <div className="animate-float absolute -right-3 top-7 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slatecard/95 sm:-right-5">
              <div className="font-display text-xl font-bold leading-none text-amber-500 dark:text-amber-400">
                1804
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                LeetCode · Top 10%
              </div>
            </div>

            <div className="absolute -left-3 bottom-10 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slatecard/95 sm:-left-5">
              <div className="font-display text-xl font-bold leading-none text-teal-600 dark:text-teal-400">
                800+
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                DSA Problems Solved
              </div>
            </div>

            <div className="absolute -bottom-3 right-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 shadow-xl backdrop-blur-md dark:border-slate-700/80 dark:bg-slatecard/95">
              <Trophy className="h-4 w-4 text-amber-500 dark:text-amber-400" />
              <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                SDG Hackathon Winner
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
