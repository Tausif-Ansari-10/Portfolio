'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { LuExternalLink, LuArrowUpRight, LuFolder, LuCheck } from 'react-icons/lu';
import { FaGithub } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { projectsData } from '../lib/data';
import GlassCard from './ui/GlassCard';

export default function Projects() {
  return (
    <section id="projects" className="py-10 md:py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          <motion.div
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold flex items-center space-x-4 font-syne">
              <span className="text-cyan-400">02.</span>
              <span>Featured Work</span>
              <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {projectsData.map((project) => (
              <motion.div key={project.id} variants={fadeInUp}>
                <GlassCard className="flex flex-col h-full p-8 md:p-10">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center space-x-4">
                      <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                        <LuFolder size={24} />
                      </div>
                      {project.status === 'completed' && (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-extrabold uppercase tracking-[2px] px-3 py-1.5 rounded-lg h-fit flex items-center space-x-1.5 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                          <LuCheck size={12} strokeWidth={3} />
                          <span>Done</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-5 text-slate-400 transition-colors">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="hover:text-cyan-400 hover:scale-110 transition-all duration-300"
                        >
                          <FaGithub size={22} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="hover:text-cyan-400 hover:scale-110 transition-all duration-300"
                        >
                          <LuExternalLink size={22} />
                        </a>
                      )}
                    </div>
                  </div>

                  {project.image && (
                    <div className="relative w-full h-48 mb-8 rounded-2xl overflow-hidden border border-white/5 group-hover:border-cyan-500/30 transition-colors">
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    </div>
                  )}

                  <div className="flex-1 space-y-4">
                    <h3 className="text-2xl font-bold font-syne text-white group-hover:text-cyan-400 transition-colors uppercase tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase font-black tracking-widest text-slate-500 bg-white/5 px-3 py-1 rounded-full group-hover:text-cyan-400/70 group-hover:border-cyan-400/10 transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-[2px] text-cyan-400 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="mr-2">View Case Study</span>
                    <LuArrowUpRight size={14} />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
