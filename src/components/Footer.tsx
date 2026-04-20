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
            <p className="text-slate-400 text-sm md:text-lg max-w-md leading-relaxed font-medium">
              Building scalable web applications that combine clean code with
              exceptional user experiences.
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

          <div className="lg:col-span-6 flex flex-col items-center md:items-end justify-between h-full space-y-7 md:space-y-12">
            <div className="grid grid-cols-5 gap-x-6 md:gap-x-10 text-[11px] md:text-[10px] uppercase font-black tracking-[2px] md:tracking-[3px] text-slate-500 w-full md:w-auto text-center md:text-right">
              <a href="#about" className="hover:text-cyan-400 transition-colors hover:scale-110 transition-transform">
                About
              </a>
              <a href="#career" className="hover:text-cyan-400 transition-colors hover:scale-110 transition-transform">
                Career
              </a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors hover:scale-110 transition-transform">
                Work
              </a>
              <a href="#faq" className="hover:text-cyan-400 transition-colors hover:scale-110 transition-transform">
                FAQ
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors hover:scale-110 transition-transform">
                Contact
              </a>
            </div>

            <GlassCard className="p-4 md:p-6 !rounded-2xl flex items-center justify-center space-x-4 w-full md:w-auto group transition-all duration-300 hover:border-cyan-500/30">
              <div className="flex items-center space-x-2 text-slate-400 text-[10px] font-black uppercase tracking-[2px]">
                <span>Handcrafted with</span>
                <LuHeart
                  size={14}
                  className="text-red-500 fill-red-500 animate-pulse group-hover:scale-125 transition-transform"
                />
                <span>by Tausif Ansari</span>
              </div>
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
