'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { LuArrowRight, LuMessageCircle } from 'react-icons/lu';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { incrementViews, getViews } from '../lib/api';
import { portfolioData } from '../lib/data';
import Button from './ui/Button';

const tagAnimationSequence = portfolioData.taglines.flatMap((label) => [label, 2000]);

function getInitialCachedViews(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const cached = localStorage.getItem('portfolio_cached_views');
    if (cached) {
      const parsed = parseInt(cached, 10);
      if (!isNaN(parsed) && parsed > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

export default function Hero() {
  const [viewCount, setViewCount] = useState<number | null>(getInitialCachedViews);
  const [isMobile, setIsMobile] = useState(false);

  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowOpacity = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const zero = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const shineX = useSpring(useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']), springConfig);
  const shineY = useSpring(useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']), springConfig);

  const auroraShine = useTransform(
    [shineX, shineY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(0, 212, 255, 0.15) 0%, rgba(109, 40, 217, 0.12) 35%, rgba(67, 97, 238, 0.08) 65%, transparent 85%)`
  );

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    let isMounted = true;

    // 1. Initial visit registration
    const runIncrement = async () => {
      try {
        const result = await incrementViews();
        if (isMounted && typeof result.views === 'number' && result.views > 0) {
          setViewCount(result.views);
          try {
            localStorage.setItem('portfolio_cached_views', String(result.views));
          } catch {
            // Ignore storage restrictions
          }
        }
      } catch (error) {
        console.error('Failed to increment views:', error);
      }
    };

    // 2. Real-time Live Sync Polling
    const syncLatestViews = async () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      try {
        const result = await getViews();
        if (isMounted && typeof result.views === 'number' && result.views > 0) {
          setViewCount((prev) => {
            if (prev !== result.views) {
              try {
                localStorage.setItem('portfolio_cached_views', String(result.views));
              } catch {
                // Ignore storage restrictions
              }
              return result.views;
            }
            return prev;
          });
        }
      } catch {
        // Ignore background polling errors
      }
    };

    runIncrement();

    // Poll every 8 seconds for real-time live updates when page is visible
    const interval = setInterval(syncLatestViews, 8000);

    // Sync immediately when tab becomes visible or gains focus
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncLatestViews();
      }
    };

    window.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', syncLatestViews);

    return () => {
      isMounted = false;
      clearInterval(interval);
      window.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', syncLatestViews);
    };
  }, []);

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
  };

  const openExternal = (url: string) => {
    if (!url) {
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX.set(x / width - 0.5);
    mouseY.set(y / height - 0.5);
    glowX.set(x);
    glowY.set(y);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowOpacity.set(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-10 md:pt-40 md:pb-20 flex items-center overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute -z-10 w-[600px] h-[600px] rounded-full"
        style={{
          x: useTransform(glowX, (value) => value - 300),
          y: useTransform(glowY, (value) => value - 300),
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 70%)',
          opacity: glowOpacity,
        }}
      />

      <div className="container mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7 z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6 md:space-y-8"
          >
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 h-8 px-3.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full pulse-green bg-emerald-400 shrink-0" />
                <span className="text-[10px] uppercase font-bold tracking-[1.5px] text-slate-300 leading-none">
                  Open to opportunities
                </span>
              </div>

              {viewCount !== null && viewCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center gap-2.5 h-8 px-3.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                  <div className="flex items-center gap-1.5 leading-none">
                    <motion.span
                      key={viewCount}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-cyan-400 font-bold text-xs leading-none font-mono"
                    >
                      {viewCount}
                    </motion.span>
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-[1.5px] leading-none">
                      {viewCount === 1 ? 'View' : 'Views'}
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-8xl font-bold leading-[0.95] text-white tracking-tighter font-syne"
            >
              Building <br />
              <span className="text-cyan-400">scalable</span> <br />
              experiences.
            </motion.h1>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-x-3 text-lg md:text-xl font-medium text-slate-400"
            >
              <span>Crafting seamless experiences as a...</span>
              <TypeAnimation
                sequence={tagAnimationSequence}
                wrapper="span"
                cursor
                repeat={Infinity}
                className="text-cyan-400 border-b-2 border-cyan-400/30"
              />
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-md text-slate-400 max-w-xl leading-relaxed"
            >
              {portfolioData.bio}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 md:gap-6 pt-2 md:pt-4"
            >
              <Button
                onClick={() => scrollToSection('projects')}
                size="lg"
                className="rounded-2xl font-semibold text-md w-full sm:w-64"
              >
                <span>View My Work</span>
                <LuArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>

              {portfolioData.linkedin && (
                <Button
                  variant="glass"
                  size="lg"
                  className="rounded-2xl w-full sm:w-64"
                  onClick={() => openExternal(portfolioData.linkedin)}
                >
                  <FaLinkedin size={20} className="text-linkedin" />
                  <span>LinkedIn</span>
                </Button>
              )}

              <Button
                variant="glass"
                size="lg"
                className="rounded-2xl w-full sm:w-64"
                onClick={() => scrollToSection('contact')}
              >
                <LuMessageCircle size={20} />
                <span>Let&apos;s Talk</span>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <div className="md:col-span-5 relative" style={{ perspective: isMobile ? 'none' : 1200 }}>
          <motion.div
            initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              isMobile
                ? { duration: 0.5 }
                : {
                    opacity: { duration: 0.8 },
                  }
            }
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: isMobile ? zero : rotateX,
              rotateY: isMobile ? zero : rotateY,
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            }}
            whileHover={{
              scale: isMobile ? 1 : 1.02,
              boxShadow: '0 25px 50px -12px rgba(6, 182, 212, 0.25)',
            }}
            className={`glass-card p-8 relative z-20 group cursor-default origin-center will-change-transform ${
              isMobile ? '!backdrop-blur-none bg-deep-carbon/80' : ''
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10"></div>

            {!isMobile && (
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-3xl pointer-events-none -z-10"
                style={{ background: auroraShine }}
              />
            )}

            <div
              className="flex items-center space-x-4 mb-8"
              style={{ transform: isMobile ? 'none' : 'translateZ(50px)' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-cyan-400 text-3xl font-black shadow-2xl relative overflow-hidden group/logo">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-0 group-hover/logo:opacity-100 transition-opacity duration-700" />
                <span className="relative z-10 font-syne">TA</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-syne text-white">
                  {portfolioData.name}
                </h3>
                <div className="flex items-center space-x-2 text-slate-400 text-sm">
                  <span>{portfolioData.flag}</span>
                  <span>{portfolioData.location}</span>
                </div>
              </div>
            </div>

            <div
              className="bg-gray/10 rounded-xl p-6 border border-white/5 font-mono text-xs md:text-sm leading-relaxed overflow-hidden shadow-inner"
              style={{ transform: isMobile ? 'none' : 'translateZ(30px)' }}
            >
              <div className="flex space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60 shadow-[0_0_10px_rgba(239,68,68,0.15)]"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.15)]"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/60 shadow-[0_0_10px_rgba(16,185,129,0.15)]"></div>
              </div>
              <div className="space-y-1">
                <div className="flex">
                  <span className="text-purple-400 pr-2">const</span>
                  <span className="text-blue-400">developer</span>
                  <span className="text-slate-500 pr-2">=</span>
                  <span className="text-slate-300">{'{'}</span>
                </div>
                <div className="flex pl-4">
                  <span className="text-cyan-400 pr-2">name:</span>
                  <span className="text-amber-200">&quot;{portfolioData.name}&quot;</span>,
                </div>
                <div className="flex pl-4">
                  <span className="text-cyan-400 pr-2">stack:</span>
                  <span className="text-amber-200">&quot;{portfolioData.stack}&quot;</span>,
                </div>
                <div className="flex pl-4">
                  <span className="text-cyan-400 pr-2">status:</span>
                  <span className="text-amber-200">&quot;{portfolioData.status}&quot;</span>,
                </div>
                <div className="flex pl-4">
                  <span className="text-cyan-400 pr-2">passion:</span>
                  <span className="text-purple-400">true</span>
                </div>
                <div className="flex">
                  <span className="text-slate-300">{'}'}</span>;
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between items-center text-slate-500">
              <div className="flex space-x-4">
                {portfolioData.github && (
                  <a
                    href={portfolioData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile"
                    className="hover:text-cyan-400"
                  >
                    <FaGithub size={20} />
                  </a>
                )}
                {portfolioData.linkedin && (
                  <a
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile"
                    className="hover:text-cyan-400"
                  >
                    <FaLinkedin size={20} />
                  </a>
                )}
              </div>
              <div className="text-[11px] font-mono tracking-widest uppercase px-2 py-1 bg-white/10 rounded border border-white/5 text-cyan-100">
                AVAILABLE FOR HIRE
              </div>
            </div>
          </motion.div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] -z-10 bg-radial-glow opacity-30 select-none pointer-events-none"></div>
        </div>
      </div>

    </section>
  );
}
