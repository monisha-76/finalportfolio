import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { achievement, education, stats } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
            01 / About
          </span>
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
            Engineering with clarity, speed &amp; reliability
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            From designing multi-role backend systems to automating tests and cloud deployments, I focus on software that holds up in production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Story + Key Stats */}
          <article className="reveal flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white/80 p-7 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:p-8 dark:border-slate-800/80 dark:bg-slatecard/75 dark:shadow-black/30">
            <p className="text-slate-600 dark:text-slate-300">
              I am a final-year{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                B.Tech Information Technology
              </strong>{' '}
              undergraduate at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Chennai Institute of Technology
              </strong>{' '}
              (2023–2027) based in Chennai, India. I enjoy working across the full stack — crafting clean React and Next.js interfaces, architecting secure RESTful APIs with Node.js, Express.js, and MongoDB, and shipping resilient deployments with Docker, GitHub Actions CI/CD, and AWS.
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              Across two full-stack developer internships and live projects like{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                JeevanSetu
              </strong>
              , a{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Stock Security Management System
              </strong>
              , and an{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Event Management System
              </strong>
              , I have built JWT &amp; RBAC authentication, real-time WebSocket workflows, automated API test suites with Jest &amp; Supertest, and end-to-end Selenium testing.
            </p>

            <div className="mt-auto grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4 dark:border-slate-800">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-bold leading-none text-slate-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Education + Achievement */}
          <div className="flex flex-col gap-6">
            <article className="reveal rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/80 dark:bg-slatecard/75 dark:shadow-black/30">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <h3 className="text-lg font-bold">{education.degree}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {education.institution} · {education.city}
              </p>
              <div className="mt-3 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>{education.period}</span>
                <span>•</span>
                <span>
                  CGPA:{' '}
                  <strong className="font-semibold text-teal-600 dark:text-teal-400">
                    {education.cgpa}
                  </strong>
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-teal-500/20 bg-teal-500/10 px-4 py-2.5 dark:border-teal-400/20 dark:bg-teal-400/10">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  GATE Score
                </span>
                <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                  {education.gateScore}{' '}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    (Mark: {education.gateMark})
                  </span>
                </span>
              </div>
            </article>

            <article className="reveal rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/80 dark:bg-slatecard/75 dark:shadow-black/30">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                <Award className="h-3.5 w-3.5" />
                <span>Achievement</span>
              </div>
              <h3 className="text-lg font-bold">{achievement.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {achievement.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {achievement.description}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
