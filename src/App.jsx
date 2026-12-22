import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import CodingProfiles from './components/CodingProfiles.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('monisha-theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [activeSection, setActiveSection] = useState('about');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Sync theme with <html> class
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('monisha-theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // Toast auto-dismiss
  const showToast = (msg) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return undefined;
    const id = setTimeout(() => setToastMsg(''), 2500);
    return () => clearTimeout(id);
  }, [toastMsg]);

  // Scroll-spy + reveal animations
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((s) => spyObserver.observe(s));

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  // Lock body scroll when any modal is open
  useEffect(() => {
    const open = resumeOpen || Boolean(selectedProject);
    document.body.style.overflow = open ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [resumeOpen, selectedProject]);

  return (
    <div className="relative min-h-screen">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-grid-pattern" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -top-40 -left-32 -z-10 h-[500px] w-[500px] rounded-full bg-teal-400/20 blur-[120px] dark:bg-teal-400/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/4 -right-40 -z-10 h-[460px] w-[460px] rounded-full bg-indigo-500/15 blur-[120px] dark:bg-indigo-500/20"
        aria-hidden="true"
      />

      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="top">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <CodingProfiles />
        <Skills />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <Contact onCopy={showToast} onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <Toast message={toastMsg} />
    </div>
  );
}
