'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuChevronDown } from 'react-icons/lu';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { faqData } from '../lib/data';
import GlassCard from './ui/GlassCard';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-8 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
           variants={staggerContainer}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: '-100px' }}
           className="space-y-16"
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold flex items-center space-x-4 font-syne"
          >
            <span className="text-cyan-400">05.</span>
            <span>Common Questions</span>
            <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqData.map((item, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
              >
                <GlassCard 
                  hoverable={false}
                  data-no-cursor
                  className={`group overflow-hidden transition-all duration-500 !rounded-3xl ${
                    openIdx === idx ? 'ring-1 ring-cyan-400/20' : ''
                  }`}
                >
                  <button
                    data-no-cursor
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left transition-all"
                  >
                    <div className="flex items-center space-x-6">
                      <span className="font-mono text-cyan-400/30 text-xs font-black tracking-[1px]">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className={`text-sm md:text-lg font-bold uppercase transition-colors font-syne ${openIdx === idx ? 'text-cyan-400' : 'text-slate-300 group-hover:text-cyan-400'}`}>
                        {item.q}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: openIdx === idx ? 180 : 0 }}
                      className={`p-2.5 rounded-xl border transition-all ${
                        openIdx === idx ? 'bg-cyan-500/10 text-cyan-400 border-cyan-400/30' : 'text-slate-500 border-white/5'
                      }`}
                    >
                      <LuChevronDown size={20} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openIdx === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-6 md:px-8 pb-8 md:pb-10 pt-2 ml-4 md:ml-12">
                          <div className="bg-white/5 h-px w-full mb-6"></div>
                          <p className="text-lg text-slate-400 font-medium leading-loose max-w-4xl">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeInUp} className="text-center pt-8 md:pt-12">
             <p className="text-slate-500 font-bold uppercase tracking-[1px] text-xs">
                Still have questions? <a href="#contact" className="text-cyan-400 hover:text-white transition-colors border-b border-cyan-400/30">Let&apos;s connect directly.</a>
             </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
