'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LuMapPin, LuCalendar, LuExternalLink } from 'react-icons/lu';
import { fadeInUp } from '@/lib/animations';
import { experienceData } from '../lib/data';
import GlassCard from './ui/GlassCard';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="career" className="py-10 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="space-y-16">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold flex items-center space-x-4 font-syne"
          >
            <span className="text-cyan-400">04.</span>
            <span>Professional Career</span>
            <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
          </motion.h2>

          <div ref={containerRef} className="relative max-w-5xl mx-auto space-y-10 md:space-y-16">
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute left-6 md:left-1/2 h-full w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent md:-translate-x-1/2"
            />

            {experienceData.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeInUp}
                className={`flex flex-col md:flex-row items-center justify-between w-full relative z-10 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-6 md:left-1/2 top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-midnight-black transform -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>

                <div
                  className={`w-full md:w-[45%] pl-10 md:pl-0 ${
                    idx % 2 === 0 ? 'md:pl-10' : 'md:pr-10'
                  }`}
                >
                  <GlassCard className="p-6 md:p-10 !rounded-3xl h-full relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-5">
                      <div className="space-y-1">
                        <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-tight font-syne leading-tight">
                          {exp.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-cyan-400 font-bold text-[13px]">
                          <span>{exp.company}</span>
                          {exp.companyUrl && (
                            <a
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-white transition-colors"
                            >
                              <LuExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-shrink-0">
                        {exp.current && (
                          <span className="text-[9px] uppercase font-black tracking-widest text-slate-950 bg-cyan-400 px-2.5 py-1 rounded-lg">
                            Current
                          </span>
                        )}
                        {exp.completed && (
                          <span className="text-[9px] uppercase font-black tracking-widest text-white bg-purple-600 px-2.5 py-1 rounded-lg">
                            Graduated
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 mb-6 text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      <div className="flex items-center space-x-2">
                        <LuCalendar size={13} className="text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <LuMapPin size={13} className="text-cyan-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {exp.description.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-3 text-slate-400 text-[13px] leading-relaxed"
                        >
                          <span className="text-cyan-400 font-bold mt-1 text-xs">&gt;</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2.5 pt-6 border-t border-white/5">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-black uppercase tracking-[2px] text-slate-500 bg-white/5 py-1.5 px-3 rounded-full hover:text-cyan-400 hover:bg-cyan-400/5 transition-all cursor-default border border-transparent hover:border-cyan-400/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>

                <div className="hidden md:block w-[45%]"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
