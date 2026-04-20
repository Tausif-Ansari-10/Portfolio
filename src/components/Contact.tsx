'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuMail,
  LuPhone,
  LuMapPin,
  LuSend,
  LuCircleCheck,
  LuCircleAlert,
} from 'react-icons/lu';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { toast } from 'sonner';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { portfolioData } from '../lib/data';
import { submitContact } from '../lib/api';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';
import GlassCard from './ui/GlassCard';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      await submitContact(formData);
      toast.success("Message sent! I'll get back to you soon.");
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: unknown) {
      console.error(error);
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.';
      toast.error(message);
      setStatus('error');
      setErrorMessage(message);
    }
  };

  const contactOptions = [
    {
      icon: <LuMail size={24} />,
      label: 'Email',
      value: portfolioData.email,
      href: `mailto:${portfolioData.email}`,
    },
    {
      icon: <FaLinkedin size={24} />,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: portfolioData.linkedin,
    },
    {
      icon: <LuPhone size={24} />,
      label: 'Call',
      value: portfolioData.phone,
      href: `tel:${portfolioData.phone}`,
    },
    {
      icon: <LuMapPin size={24} />,
      label: 'Location',
      value: portfolioData.location,
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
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
            <span className="text-cyan-400">06.</span>
            <span>Get In Touch</span>
            <div className="flex-1 h-px bg-white/10 ml-4 hidden md:block"></div>
          </motion.h2>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              {contactOptions.map((option, index) =>
                option.href ? (
                  <motion.a
                    key={index}
                    href={option.href}
                    variants={fadeInUp}
                    className="block"
                    target={option.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      option.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                  >
                    <GlassCard className="flex items-center space-x-6 p-6 md:p-8 !rounded-2xl">
                      <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all duration-300">
                        {option.icon}
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">
                          {option.label}
                        </span>
                        <span className="text-slate-200 group-hover:text-cyan-400 font-medium transition-colors">
                          {option.value}
                        </span>
                      </div>
                    </GlassCard>
                  </motion.a>
                ) : (
                  <motion.div key={index} variants={fadeInUp}>
                    <GlassCard className="flex items-center space-x-6 p-6 md:p-8 !rounded-2xl">
                      <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400">
                        {option.icon}
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">
                          {option.label}
                        </span>
                        <span className="text-slate-200 font-medium">
                          {option.value}
                        </span>
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              )}

              <motion.div variants={fadeInUp} className="flex space-x-4 pt-4">
                {portfolioData.github && (
                  <a
                    href={portfolioData.github}
                    className="flex-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile"
                  >
                    <GlassCard className="flex justify-center p-6 !rounded-2xl hover:text-cyan-400 transition-all">
                      <FaGithub size={24} />
                    </GlassCard>
                  </a>
                )}
                {portfolioData.linkedin && (
                  <a
                    href={portfolioData.linkedin}
                    className="flex-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile"
                  >
                    <GlassCard className="flex justify-center p-6 !rounded-2xl hover:text-cyan-400 transition-all">
                      <FaLinkedin size={24} />
                    </GlassCard>
                  </a>
                )}
              </motion.div>
            </div>

            <div className="lg:col-span-8">
              <motion.div variants={fadeInUp}>
                <GlassCard className="p-6 md:p-14 !rounded-3xl border-white/5 shadow-2xl">
                  <div className="flex items-center space-x-3 mb-10">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold font-syne bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                      Let&apos;s Connect
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid md:grid-cols-2 gap-10">
                      <Input
                        label="Your Name"
                        required
                        value={formData.name}
                        onChange={(event) =>
                          setFormData({ ...formData, name: event.target.value })
                        }
                        placeholder="Ex: Tausif Ansari"
                      />
                      <Input
                        label="Email Address"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({ ...formData, email: event.target.value })
                        }
                        placeholder="Ex: yours@gmail.com"
                      />
                    </div>

                    <Textarea
                      label="Your Message"
                      required
                      value={formData.message}
                      onChange={(event) =>
                        setFormData({ ...formData, message: event.target.value })
                      }
                      placeholder="How can I help you today?"
                    />

                    <div className="space-y-5">
                      <Button
                        type="submit"
                        isLoading={status === 'loading'}
                        size="lg"
                        className={`w-full rounded-2xl ${
                          status === 'success'
                            ? 'bg-green-500 text-slate-950 shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                            : status === 'error'
                              ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]'
                              : ''
                        }`}
                      >
                        <AnimatePresence mode="wait">
                          {status === 'success' ? (
                            <motion.div
                              key="success"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-2"
                            >
                              <LuCircleCheck size={20} />
                              <span>Message Sent!</span>
                            </motion.div>
                          ) : status === 'error' ? (
                            <motion.div
                              key="error"
                              initial={{ x: 10, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              className="flex items-center gap-2"
                            >
                              <LuCircleAlert size={20} />
                              <span>Try Again</span>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="idle"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="flex items-center gap-2"
                            >
                              <LuSend size={20} />
                              <span>SEND MESSAGE</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Button>

                      <p className="text-center text-slate-500 text-sm font-medium tracking-wide">
                        I&apos;ll get back to you within 24 hours
                      </p>
                    </div>
                  </form>

                  <AnimatePresence>
                    {status === 'error' && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 text-center text-red-400 text-sm font-medium"
                      >
                        {errorMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
