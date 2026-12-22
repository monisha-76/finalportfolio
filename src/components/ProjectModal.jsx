import React from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slatecard">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
              {project.category}
            </span>
            <h2 id="project-modal-title" className="mt-1 text-xl font-bold leading-snug">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-teal-500 hover:text-teal-600 dark:border-slate-700 dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 overflow-auto p-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>

          <div>
            <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Key Highlights
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {project.highlights.map((item) => (
                <li key={item} className="relative pl-4">
                  <span className="absolute left-0 font-bold text-teal-500 dark:text-teal-400">
                    ▸
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-2.5 py-1 font-mono text-xs font-medium text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:-translate-y-0.5 dark:from-teal-400 dark:to-sky-400 dark:text-slate-950"
            >
              <span>Open Live Deployment</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
