import React from 'react';
import { motion } from 'motion/react';
import { Award, Sparkles, GlassWater, Users, Vote, ChevronDown, BookOpen, ShieldCheck } from 'lucide-react';
import { ASSETS, CANDIDATE_INFO, ACHIEVEMENTS } from '../data/campaignData';
import { ElectionCountdown } from './CampaignTools';

interface HeroProps {
  onOpenVoteModal: () => void;
  onOpenManifestoModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVoteModal, onOpenManifestoModal }) => {
  const electionCountdownTarget =
    (import.meta.env.VITE_ELECTION_DATE as string | undefined) ?? '2026-08-26T09:00:00+01:00';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-28 flex items-center justify-center overflow-hidden bg-[#043927] bg-cover bg-center"
      style={{ backgroundImage: `url(${ASSETS.heroBg})` }}
    >
      {/* Subtle Dark Emerald Overlay with Soft Blur and Low Opacity for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#043927]/90 via-[#043927]/85 to-[#043927]/95 backdrop-blur-[3px]"></div>

      {/* Editorial Grid Line Accents */}
      <div className="absolute inset-0 pointer-events-none border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto h-full border-x border-[#D4AF37]/10"></div>
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text & Campaign Callouts */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2"
            >
              <div className="bg-[#1A1A1A] text-[#D4AF37] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.25em] shadow-lg border border-[#D4AF37]/60">
                Ikeja Club • Elections 2026
              </div>
            </motion.div>

            {/* Reorganized Typography Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.02] text-white tracking-tight">
                <span className="block text-[#D4AF37] text-3xl sm:text-5xl md:text-6xl font-sans font-black tracking-[0.2em] uppercase mb-1 sm:mb-2">
                  VOTE
                </span>
                ENGR. TOLULOPE <br />
                <span className="text-[#D4AF37]">OREDOPE</span>{' '}
                <span className="text-2xl sm:text-4xl italic text-white/95 font-serif font-normal">
                  (BISHOP)
                </span>
              </h1>

              {/* Subheadline: Candidate for Social Secretary */}
              <p className="text-lg sm:text-2xl font-serif italic text-[#D4AF37] font-normal tracking-wide pt-1">
                Candidate for Social Secretary
              </p>
            </motion.div>

            {/* Campaign Message in Glassmorphism Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 sm:p-7 bg-[#1A1A1A]/85 backdrop-blur-md border-l-4 border-[#D4AF37] border-y border-r border-[#D4AF37]/30 shadow-2xl relative overflow-hidden"
            >
              <blockquote className="text-base sm:text-lg lg:text-xl font-serif italic text-white/95 leading-relaxed">
                "Building Connections. Creating Memorable Experiences. Strengthening Our Community."
              </blockquote>
            </motion.div>

            <ElectionCountdown targetDate={electionCountdownTarget} />

            {/* Three Refined Call-To-Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              {/* Button 1: Vote for Bishop */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenVoteModal}
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#1A1A1A] font-extrabold text-xs uppercase tracking-widest shadow-2xl hover:bg-amber-300 transition-all flex items-center justify-center space-x-2.5"
              >
                <Vote className="w-4 h-4 text-[#1A1A1A]" />
                <span>Vote for Bishop</span>
              </motion.button>

              {/* Button 2: Read My Vision */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenManifestoModal}
                className="w-full sm:w-auto px-7 py-4 border border-white/50 bg-[#043927]/80 backdrop-blur-md text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-[#043927] transition-all flex items-center justify-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read My Vision</span>
              </motion.button>

              {/* Button 3: Leadership Journey */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('leadership')}
                className="w-full sm:w-auto px-7 py-4 bg-[#1A1A1A]/85 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] font-bold text-xs uppercase tracking-widest hover:border-[#D4AF37] hover:bg-[#1A1A1A] transition-all flex items-center justify-center space-x-2"
              >
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>Leadership Journey</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Prominent Portrait & Floating Glassmorphism Cards */}
          <div className="lg:col-span-6 xl:col-span-5 relative flex justify-center items-center">
            
            {/* Background Ambient Gold Halo */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D4AF37]/30 via-transparent to-[#D4AF37]/20 rounded-3xl filter blur-2xl opacity-60"></div>

            {/* Main Enlarged & Prominent Portrait Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-xl p-3.5 sm:p-5 bg-[#1A1A1A]/90 backdrop-blur-lg border-2 border-[#D4AF37] shadow-[0_25px_60px_rgba(0,0,0,0.7)] rounded-sm"
            >
              <div className="relative overflow-hidden aspect-[4/5] sm:h-[600px] lg:h-[650px] bg-[#043927] group border border-[#D4AF37]/40">
                <img
                  src={ASSETS.bishopPortrait}
                  alt="Engr. Tolulope Oredope (Bishop)"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 filter contrast-[1.05]"
                />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#043927] via-[#043927]/90 to-transparent text-center">
                  <span className="text-[11px] font-extrabold text-[#D4AF37] tracking-[0.25em] uppercase">
                    Ikeja Club Member
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-white mt-1">
                    Engr. Tolulope Oredope
                  </h3>
                  <p className="text-xs text-white/90 font-mono tracking-widest uppercase mt-1">
                    COREN Registered Engineer • Visionary Administrator
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        </div>

        {/* Floating Glassmorphism Achievements Bar (4 Key Cards Grid below Hero for Mobile/Tablet context) */}
        <div className="mt-24 pt-10 border-t border-[#D4AF37]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 bg-[#1A1A1A]/80 backdrop-blur-md border border-[#D4AF37]/30 flex items-start space-x-3.5 hover:border-[#D4AF37] hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)] transition-all duration-300"
              >
                <div className="p-2.5 bg-[#043927] border border-[#D4AF37] text-[#D4AF37] shrink-0">
                  {idx === 0 && <ShieldCheck className="w-4 h-4" />}
                  {idx === 1 && <Award className="w-4 h-4" />}
                  {idx === 2 && <GlassWater className="w-4 h-4" />}
                  {idx === 3 && <Users className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">{item.title}</h4>
                  <p className="text-[11px] text-white/75 mt-1.5 leading-relaxed">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] hover:text-white transition-colors"
          >
            <span className="font-semibold mb-1">Discover Candidate Journey</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#D4AF37]" />
          </button>
        </div>

      </div>
    </section>
  );
};
