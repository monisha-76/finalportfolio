import React, { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Contact({ onCopy, onOpenResume }) {
  const [copiedId, setCopiedId] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const contactItems = [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyValue: profile.email,
      icon: Mail,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: profile.phoneFormatted,
      href: `tel:+91${profile.phone}`,
      copyValue: profile.phone,
      icon: Phone,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: profile.githubLabel,
      href: profile.githubUrl,
      copyValue: profile.githubUrl,
      external: true,
      icon: Github,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedinUrl,
      copyValue: profile.linkedinUrl,
      external: true,
      icon: Linkedin,
    },
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      icon: MapPin,
    },
  ];

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    onCopy(`Copied: ${text}`);
    setTimeout(() => setCopiedId(''), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onCopy('Please fill in all fields.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onCopy('Opening your email client...');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-100/70 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#0b1220]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-teal-600 dark:text-teal-400">
            06 / Contact
          </span>
          <h2 className="mb-3 text-3xl font-bold sm:text-4xl">
            Let’s build something meaningful
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Open to software engineering internships, full-time 2027 graduate roles, and full-stack collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Direct Contact Items */}
          <div className="reveal space-y-3.5">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-4 shadow-lg shadow-slate-900/5 transition hover:border-teal-500/40 dark:border-slate-800/80 dark:bg-slatecard/85 dark:shadow-black/25 dark:hover:border-teal-400/40"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-500/10 text-teal-600 dark:bg-teal-400/10 dark:text-teal-300">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-teal-600 dark:text-slate-100 dark:hover:text-teal-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="block truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.value}
                      </span>
                    )}
                  </div>

                  {item.copyValue ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.copyValue)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition hover:border-teal-500 hover:bg-teal-500/10 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400 dark:hover:text-teal-300"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-teal-600 transition hover:bg-teal-500/10 dark:text-teal-400"
                    >
                      Resume
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Email Compose Form */}
          <form
            onSubmit={handleSubmit}
            className="reveal flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 sm:p-7 dark:border-slate-800/80 dark:bg-slatecard/85 dark:shadow-black/30"
          >
            <div>
              <h3 className="text-xl font-bold">Send a quick message</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Opens your email app pre-filled directly to {profile.shortName}.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Your Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="jane@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                placeholder="Hi Monisha, I’d love to connect about..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="resize-y rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
              />
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:shadow-teal-500/40 dark:from-teal-400 dark:to-sky-400 dark:text-slate-950"
            >
              <span>Compose Email</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
