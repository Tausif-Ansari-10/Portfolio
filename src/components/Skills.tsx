'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { skillsData } from '../lib/data';
import GlassCard from './ui/GlassCard';
import Image from 'next/image';

const TABS = Object.keys(skillsData);

export default function Skills() {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  return (
    <section id="skills" className="py-10 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
           variants={staggerContainer}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: '-100px' }}
           className="space-y-16"
        >
          <motion.div variants={fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-5xl font-bold flex items-center space-x-4 font-syne">
              <span className="text-cyan-400">03.</span>
              <span>Skills & Expertise</span>
              <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
            </h2>

            {/* Tab Switcher */}
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 p-1.5 rounded-2xl w-full md:w-fit overflow-x-auto scrollbar-hide backdrop-blur-md">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 relative whitespace-nowrap ${
                    activeTab === tab ? 'text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{tab}</span>
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute inset-0 bg-cyan-400 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Icons Grid */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-2 sm:grid-cols-3 gap-5 md:gap-8"
              >
                {skillsData[activeTab].map((skill) => (
                  <motion.div 
                    key={skill.name}
                    variants={fadeInUp}
                    className="relative group"
                  >
                    <GlassCard className="flex flex-col items-center justify-center p-6 md:p-10 !rounded-3xl hover:-translate-y-2 transition-all duration-300 h-full cursor-default">
                      <div className="w-10 h-10 md:w-14 md:h-14 mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center opacity-100 relative">
                        <Image 
                          src={skill.icon} 
                          alt={skill.name} 
                          fill
                          unoptimized
                          sizes="(min-width: 768px) 56px, 40px"
                          className="object-contain" 
                        />
                      </div>
                      <span className="text-[10px] font-black tracking-[2px] text-slate-500 group-hover:text-cyan-400 uppercase text-center transition-colors">
                        {skill.name}
                      </span>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Proficiency List */}
            <div className="h-full flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-10"
                >
                  <GlassCard className="!bg-cyan-500/5 border-l-4 !border-l-cyan-400 p-8 !rounded-r-3xl !rounded-l-none">
                    <p className="text-slate-300 italic font-medium leading-relaxed text-lg">
                      {activeTab === 'Frontend' && '"Crafting immersive user interfaces with modern frameworks and smooth animations."'}
                      {activeTab === 'Backend' && '"Architecting robust server-side logic and highly-performant RESTful APIs."'}
                      {activeTab === 'Database' && '"Designing efficient data models and optimizing query performance for scalability."'}
                      {activeTab === 'Tools' && '"Streamlining development workflows and ensuring code quality with industry-standard tools."'}
                    </p>
                    <span className="block mt-4 text-[10px] uppercase font-black tracking-[3px] text-cyan-400">Current Focus Area</span>
                  </GlassCard>

                  <div className="space-y-10 px-2 mt-4">
                    {skillsData[activeTab].slice(0, 6).map((skill, idx) => (
                      <div key={skill.name} className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[2px]">
                          <span className="text-slate-400">{skill.name}</span>
                          <span className="text-cyan-400">{skill.level}%</span>
                        </div>
                        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10 p-[1px] relative">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.4)] relative z-10"
                          />
                          {/* Progress bar background glow */}
                          <div className="absolute inset-0 bg-cyan-400/5 -z-0"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
