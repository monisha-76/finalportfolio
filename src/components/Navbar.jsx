import React, { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/portfolio.js';

const navLinks = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#coding', id: 'coding', label: 'Coding' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export default function Navbar({
  darkMode,
  onToggleTheme,
  activeSection,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-200 ${
        scrolled
          ? 'border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-obsidian/80'
          : 'border-transparent bg-slate-50/70 dark:bg-obsidian/60'
      }`}
    >
      <div className="mx-auto flex h-[74px] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
          aria-label={`${profile.name} home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-indigo-500 text-sm font-bold text-slate-950 shadow-md shadow-teal-500/20">
            {profile.initials}
          </span>
          <span>
            {profile.shortName}
            <span className="text-teal-500 dark:text-teal-400">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-500/10 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-500/10 hover:text-teal-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-600 dark:border-slate-700 dark:bg-slatecard/80 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-300/80 bg-white/70 text-slate-700 md:hidden dark:border-slate-700 dark:bg-slatecard/80 dark:text-slate-200"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-lg md:hidden dark:border-slate-800 dark:bg-slatecard/95"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-teal-500/10 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
