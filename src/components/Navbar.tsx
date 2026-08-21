'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuMenu, LuX, LuArrowUpRight } from 'react-icons/lu';
import Button from './ui/Button';
import { portfolioData } from '../lib/data';

const ResumeModal = dynamic(() => import('./ResumeModal'), { ssr: false });

const NAV_LINKS = [
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Career', id: 'career' },
  { name: 'FAQ', id: 'faq' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const hasResume = Boolean(portfolioData.resume);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const currentSection = NAV_LINKS.map((link) => document.getElementById(link.id)).find(
        (section) => {
          if (!section) {
            return false;
          }

          const rect = section.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
      );

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const shouldLock = mobileMenuOpen || resumeModalOpen;
    document.body.style.overflow = shouldLock ? 'hidden' : '';
    document.documentElement.style.overflow = shouldLock ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileMenuOpen, resumeModalOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    const offset = 80;
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });

    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 bg-midnight-black/40 backdrop-blur-xl shadow-2xl shadow-indigo-500/5'
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-1 group">
            <div className="relative">
              <span className="text-cyan-400 font-mono text-2xl group-hover:scale-110 transition-transform inline-block">
                &lt;
              </span>
              <span className="text-white font-mono text-2xl font-black tracking-tighter uppercase ml-1">
                Tausif
              </span>
              <span className="text-cyan-400 font-mono text-2xl group-hover:scale-110 transition-transform inline-block ml-1">
                /&gt;
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-500"></div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className={`px-5 py-2 rounded-full text-xs font-medium uppercase tracking-[2px] transition-all duration-300 relative group ${
                  activeSection === link.id
                    ? 'text-cyan-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {activeSection === link.id && (
                  <motion.div
                    layoutId="navActive"
                    className="absolute inset-0 bg-white/5 rounded-full border border-white/10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-cyan-400 group-hover:w-1/2 transition-all duration-300"></div>
              </button>
            ))}

            {hasResume && (
              <div className="hidden lg:flex items-center ml-4 pl-4 border-l border-white/15">
                <Button
                  size="sm"
                  className="rounded-full font-bold"
                  onClick={() => setResumeModalOpen(true)}
                >
                  <span className="leading-none font-syne">Resume</span>
                  <LuArrowUpRight
                    size={14}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Button>
              </div>
            )}
          </div>

          <button
            className="md:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-x-0 top-[73px] h-[calc(100vh-73px)] bg-midnight-black/95 backdrop-blur-2xl z-40 border-t border-white/5 md:hidden overflow-y-auto"
            >
              <div className="flex flex-col px-6 py-12 min-h-full">
                <div className="flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.name}
                      onClick={() => scrollToSection(link.id)}
                      className={`text-left py-4 text-md font-medium font-syne uppercase border-b border-white/10 transition-all active:translate-x-2 duration-300 ${
                        activeSection === link.id
                          ? 'text-cyan-400'
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </button>
                  ))}
                  {hasResume && (
                    <button
                      onClick={() => {
                        setResumeModalOpen(true);
                        setMobileMenuOpen(false);
                      }}
                      className="text-left py-4 text-md font-medium font-syne uppercase border-b border-white/10 text-cyan-400 flex items-center justify-between transition-colors hover:text-white"
                    >
                      <span className="leading-none">Resume</span>
                      <LuArrowUpRight size={18} className="shrink-0" />
                    </button>
                  )}
                </div>

                <div className="mt-auto pt-12 text-center text-slate-600 text-xs font-bold uppercase tracking-wide">
                  Available for project inquiries
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {hasResume && (
        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          resumeUrl={portfolioData.resume}
        />
      )}
    </>
  );
}
