import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ASSETS } from '../data/campaignData';

export const CampaignLoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + 2.8));
    }, 24);

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 1220);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1560);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#043927]"
      aria-label="Campaign loading screen"
    >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,57,39,0.94),rgba(4,57,39,0.98))]" />

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10 flex w-[min(90vw,26rem)] flex-col items-center rounded-[2rem] border border-[#D4AF37]/30 bg-[#1A1A1A]/70 px-8 py-10 text-center shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_62%)]"
          />

          <motion.img
            src={ASSETS.campaignLogo}
            alt="Bishop Campaign Logo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 h-24 w-24 rounded-full border border-[#D4AF37]/40 bg-[#1A1A1A] object-contain p-2 shadow-[0_0_35px_rgba(212,175,55,0.22)]"
          />

          <div className="relative z-10 mt-6 space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#D4AF37]">Ikeja Club 1966</p>
            <h1 className="text-2xl font-serif text-white sm:text-3xl">Bishop Campaign</h1>
            <p className="text-sm text-white/75">Preparing an elegant experience...</p>
          </div>

          <div className="relative z-10 mt-8 w-full">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,#f3cf65,#d4af37,#b8860b)]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-white/55">
              <span>Loading</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
        </motion.div>
    </motion.div>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[90] h-1 w-full origin-left bg-transparent"
    >
      <motion.div
        className="h-full rounded-r-full bg-[linear-gradient(90deg,#f3cf65,#d4af37,#b8860b)] shadow-[0_0_18px_rgba(212,175,55,0.45)]"
        style={{ width: `${progress}%` }}
      />
    </motion.div>
  );
};