import React from 'react';
import { profile } from '../data/portfolio.js';

export default function Footer({ onOpenResume }) {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50 py-7 dark:border-slate-800/80 dark:bg-obsidian">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()}{' '}
          <strong className="font-semibold text-slate-800 dark:text-slate-200">
            {profile.name}
          </strong>{' '}
          · Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-teal-600 dark:hover:text-teal-400"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-teal-600 dark:hover:text-teal-400"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition hover:text-teal-600 dark:hover:text-teal-400"
          >
            View Resume
          </button>
        </div>
      </div>
    </footer>
  );
}
