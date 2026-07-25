import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Download, Printer, CheckCircle, Calendar, Sparkles, Award } from 'lucide-react';
import { VISION_PILLARS, CANDIDATE_INFO } from '../data/campaignData';

interface ManifestoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVoteModal: () => void;
}

export const ManifestoModal: React.FC<ManifestoModalProps> = ({ isOpen, onClose, onOpenVoteModal }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#043927]/95 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="w-full max-w-4xl bg-[#1A1A1A] border border-[#D4AF37] shadow-2xl p-6 sm:p-10 my-8 relative max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/80 hover:text-[#D4AF37] p-2 bg-[#043927] border border-[#D4AF37]/40"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="border-b border-[#D4AF37]/30 pb-6 mb-8 text-left space-y-2">
            <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-[0.2em] py-1 border-b border-[#D4AF37]/30">
              OFFICIAL VISION & SOCIAL BLUEPRINT 2026
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-white pt-2">
              The Blueprint for Social Excellence
            </h2>
            <p className="text-xs text-[#D4AF37] uppercase tracking-wider font-mono">
              Engr. Tolulope Oredope (Bishop) • Candidate for Social Secretary, Ikeja Club 1966
            </p>
          </div>

          {/* Vision Intro Statement */}
          <div className="p-6 bg-[#043927] border border-[#D4AF37]/30 mb-8 space-y-3">
            <h3 className="text-lg font-serif text-[#D4AF37]">
              Candidate's Solemn Promise to Members
            </h3>
            <blockquote className="text-sm sm:text-base text-white/90 italic font-serif leading-relaxed">
              "As Social Secretary of Ikeja Club 1966, my primary duty is to build lasting connections, create unforgettable experiences, and elevate our club's social prestige. Every naira spent will be accounted for, every section will be involved, and every member will feel proud to belong."
            </blockquote>
          </div>

          {/* 5 Pillars Detailed Overview */}
          <div className="space-y-8 mb-10 text-left">
            <h3 className="text-xl font-serif text-white border-b border-[#D4AF37]/20 pb-2">
              The 5 Pillars of Action
            </h3>

            {VISION_PILLARS.map((p) => (
              <div key={p.id} className="p-6 bg-[#043927] border border-[#D4AF37]/30 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-serif text-[#D4AF37]">
                    0{p.number}
                  </span>
                  <h4 className="text-lg font-serif text-white">{p.title}</h4>
                </div>

                <p className="text-xs text-white/80 leading-relaxed font-light">{p.fullDesc}</p>

                <div className="space-y-2 pt-2">
                  <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
                    Deliverables & Action Items:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
                    {p.keyActionPoints.map((pt, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37] mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Call To Action */}
          <div className="pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => {
                onClose();
                onOpenVoteModal();
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors shadow-lg"
            >
              Pledge Your Vote for Bishop Now
            </button>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#043927] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-colors"
            >
              Close Vision
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
