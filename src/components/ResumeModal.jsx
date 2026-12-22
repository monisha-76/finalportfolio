import React, { useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  achievement,
  codingProfiles,
  education,
  experiences,
  profile,
  projects,
} from '../data/portfolio.js';

export default function ResumeModal({ open, onClose }) {
  const [tab, setTab] = useState('pdf');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slatecard">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div>
            <h2 id="resume-modal-title" className="text-lg font-bold">
              {profile.name} — Resume
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Preview original PDF or switch to Reader View
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Segmented Switch */}
            <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setTab('pdf')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  tab === 'pdf'
                    ? 'bg-teal-500 text-white dark:bg-teal-400 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                PDF
              </button>
              <button
                type="button"
                onClick={() => setTab('reader')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  tab === 'reader'
                    ? 'bg-teal-500 text-white dark:bg-teal-400 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Reader View
              </button>
            </div>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open Tab</span>
            </a>

            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-95 dark:from-teal-400 dark:to-sky-400 dark:text-slate-950"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-500 hover:text-teal-600 dark:border-slate-700 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-4 sm:p-5">
          {tab === 'pdf' ? (
            <div>
              <iframe
                src={`${profile.resumePath}#view=FitH`}
                title={`${profile.name} Resume PDF`}
                className="h-[68vh] w-full rounded-xl border border-slate-200 bg-white dark:border-slate-700"
              />
              <p className="mt-2.5 text-center text-xs text-slate-500 dark:text-slate-400">
                Having trouble previewing the PDF inline? Switch to{' '}
                <button
                  type="button"
                  onClick={() => setTab('reader')}
                  className="font-semibold text-teal-600 underline dark:text-teal-400"
                >
                  Reader View
                </button>{' '}
                or click <strong>Open Tab</strong> / <strong>Download</strong>.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-800 dark:bg-obsidian">
              <div className="border-b border-slate-200 pb-4 text-center dark:border-slate-800">
                <h3 className="text-2xl font-bold">{profile.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {profile.email} · {profile.phoneFormatted} · {profile.location}
                </p>
                <p className="mt-1 text-xs">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline dark:text-teal-400"
                  >
                    {profile.githubLabel}
                  </a>
                  {' · '}
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline dark:text-teal-400"
                  >
                    {profile.linkedinLabel}
                  </a>
                </p>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Education
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <strong>{education.degree}</strong>, {education.institution} ({education.period}) — CGPA:{' '}
                  {education.cgpa}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  GATE Score: {education.gateScore} (Mark: {education.gateMark})
                </p>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Coding Profiles
                </h4>
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                  {codingProfiles.map((cp) => (
                    <li key={cp.id}>
                      <strong>{cp.platform}:</strong> {cp.badge} · Rating: {cp.rating}{' '}
                      {cp.id === 'leetcode' ? '· 800+ DSA problems solved' : ''}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Experience
                </h4>
                <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {experiences.map((exp) => (
                    <p key={exp.company}>
                      <strong>
                        {exp.role}, {exp.company} ({exp.period}):
                      </strong>{' '}
                      {exp.bullets.join(' ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Projects
                </h4>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                  {projects.map((p) => (
                    <li key={p.id}>
                      <strong>{p.title}:</strong> {p.summary}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                  Achievement
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  <strong>{achievement.title}</strong>, {achievement.institution} —{' '}
                  {achievement.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
