'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { LuX, LuDownload, LuExternalLink } from 'react-icons/lu';
import Button from './ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl: string;
}

function getPreviewUrl(url: string) {
  if (url.includes('drive.google.com')) {
    return url.replace('/view', '/preview');
  }

  return url;
}

function getDownloadUrl(url: string) {
  if (url.includes('drive.google.com')) {
    const idMatch = url.match(/\/d\/(.+?)\//);

    if (idMatch?.[1]) {
      return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
    }
  }

  return url;
}

export default function ResumeModal({
  isOpen,
  onClose,
  resumeUrl,
}: ResumeModalProps) {
  const hasResume = Boolean(resumeUrl);
  const previewUrl = getPreviewUrl(resumeUrl);
  const downloadUrl = getDownloadUrl(resumeUrl);

  const openExternal = () => {
    if (!downloadUrl) {
      return;
    }

    window.open(downloadUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-midnight-black/80 backdrop-blur-md z-[100] cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-20 bg-deep-carbon/90 border border-white/10 rounded-3xl z-[101] overflow-hidden flex flex-col shadow-2xl shadow-cyan-500/10"
          >
            <div className="flex items-center justify-between p-4 md:px-8 bg-white/5 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <LuExternalLink size={18} />
                </div>
                <h3 className="text-white font-bold font-syne uppercase tracking-wider text-sm md:text-base">
                  Resume Preview
                </h3>
              </div>

              <div className="flex items-center space-x-2">
                {hasResume && (
                  <Button
                    variant="glass"
                    size="sm"
                    className="hidden md:flex"
                    onClick={openExternal}
                  >
                    <LuDownload size={16} />
                    <span>Download PDF</span>
                  </Button>
                )}

                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/10"
                  aria-label="Close resume preview"
                >
                  <LuX size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-midnight-black/40 relative">
              {hasResume ? (
                <>
                  <iframe
                    src={previewUrl}
                    className="w-full h-full border-none"
                    title="Resume Preview"
                    loading="lazy"
                  />

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] md:hidden">
                    <Button
                      className="w-full shadow-xl shadow-cyan-500/20"
                      onClick={openExternal}
                    >
                      <LuDownload size={20} />
                      <span>Download Resume</span>
                    </Button>
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center px-6 text-center text-slate-400">
                  Resume link is not configured yet. Add `NEXT_PUBLIC_RESUME_LINK` before
                  deploying.
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
