'use client';

import Link from 'next/link';
import { LuHeart } from 'react-icons/lu';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { portfolioData } from '../lib/data';
import GlassCard from './ui/GlassCard';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-10 md:pt-16 pb-10 md:py-20 relative overflow-hidden bg-midnight-black">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 md:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 text-center md:text-left">
            <Link href="/" className="flex items-center space-x-3 group justify-center md:justify-start">
              <div className="flex items-center">
                <span className="text-white font-syne text-xl font-bold tracking-tight uppercase">
                  Tausif
                </span>
                <div className="h-5 w-px bg-cyan-400/50 mx-2.5 rotate-[20deg]" />
                <span className="text-slate-500 font-syne text-xl font-light tracking-wider uppercase">
                  Ansari
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm md:text-base max-w-md leading-relaxed font-medium">
              Specializing in production-grade web applications, scalable backend architectures, and high-performance user interfaces.
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-6">
              {portfolioData.github && (
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub profile"
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
                >
                  <FaGithub size={24} />
                </a>
              )}
              {portfolioData.linkedin && (
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile"
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
                >
                  <FaLinkedin size={24} />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center md:items-end justify-between h-full space-y-6 md:space-y-10">
            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 gap-y-3 text-xs uppercase font-semibold tracking-[1.5px] text-slate-400">
              <a href="#about" className="hover:text-cyan-400 transition-colors">
                About
              </a>
              <a href="#career" className="hover:text-cyan-400 transition-colors">
                Career
              </a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">
                Work
              </a>
              <a href="#faq" className="hover:text-cyan-400 transition-colors">
                FAQ
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">
                Contact
              </a>
            </nav>

            <GlassCard className="px-5 py-3 !rounded-full inline-flex items-center justify-center space-x-2.5 w-auto group transition-all duration-300 hover:border-cyan-500/30">
              <span className="text-slate-400 text-xs font-medium tracking-wide">
                Handcrafted with
              </span>
              <LuHeart
                size={14}
                className="text-rose-500 fill-rose-500 animate-pulse group-hover:scale-125 transition-transform shrink-0"
              />
              <span className="text-slate-200 text-xs font-semibold tracking-wide">
                by Tausif Ansari
              </span>
            </GlassCard>
          </div>
        </div>

        <div className="pt-6 md:pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-black tracking-[2px] md:tracking-[3px] text-slate-600 space-y-6 md:space-y-0 text-center">
          <div className="flex items-center space-x-2">
            <span>{currentYear} Copyright Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
