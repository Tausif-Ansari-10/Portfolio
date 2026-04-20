'use client';

import { motion } from 'framer-motion';
import { LuArrowUpRight } from 'react-icons/lu';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { portfolioData } from '../lib/data';
import GlassCard from './ui/GlassCard';

export default function About() {
  const aboutInfo = [
    { label: 'Role', value: portfolioData.role },
    { label: 'Location', value: portfolioData.location },
    { label: 'Stack', value: 'MERN (React, Node, MongoDB, MySQL)' },
    { label: 'Available', value: portfolioData.available ? 'Yes, Open to Hire' : 'No' },
    { label: 'Experience', value: '1+ Year (Professional Experience)' },
    { label: 'Education', value: portfolioData.education.degree },
    { label: 'Institutional Body', value: portfolioData.education.institution },
    { label: 'GitHub', value: portfolioData.github, isLink: true, linkLabel: 'View GitHub' },
    { label: 'LinkedIn', value: portfolioData.linkedin, isLink: true, linkLabel: 'Connect on LinkedIn' },
  ].filter((item) => !item.isLink || item.value);

  return (
    <section id="about" className="py-10 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
           variants={staggerContainer}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: '-100px' }}
           className="max-w-5xl mx-auto"
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold mb-8 sm:mb-16 flex items-center space-x-4 font-syne"
          >
            <span className="text-cyan-400">01.</span>
            <span>At a Glance</span>
            <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
          </motion.h2>

          <motion.div variants={fadeInUp}>
            <GlassCard className="p-8 md:p-12 !rounded-3xl">
              <div className="grid md:grid-cols-2 gap-y-3 sm:gap-y-10 gap-x-16">
                {aboutInfo.map((info, idx) => (
                  <div key={idx} className="group flex flex-col space-y-2.5 pb-6 border-b border-white/5 last:border-0 hover:bg-white/[0.01] transition-all duration-300">
                    <span className="text-[10px] uppercase font-black tracking-[2px] text-slate-500">{info.label}</span>
                    <span className="text-lg font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {info.isLink ? (
                        <a href={info.value} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center space-x-2">
                           <span className="text-cyan-400">{info.linkLabel || 'View Link'}</span>
                           <LuArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        info.value
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats Bar */}
          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12"
          >
            {portfolioData.stats.map((stat, idx) => (
              <GlassCard key={idx} className="flex flex-col items-center justify-center p-10 text-center !rounded-2xl">
                <span className="text-4xl md:text-6xl font-black text-cyan-400 mb-3 tracking-tighter">{stat.value}</span>
                <span className="text-[10px] uppercase font-black tracking-[2px] text-slate-500">{stat.label}</span>
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
