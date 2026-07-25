import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, Share2, CheckCircle2, Shield, Sparkles, Award, Vote } from 'lucide-react';
import { ASSETS, CANDIDATE_INFO } from '../data/campaignData';
import { PledgeData } from '../types';

interface PledgeBadgeModalProps {
  pledgeData: PledgeData | null;
  onClose: () => void;
}

export const PledgeBadgeModal: React.FC<PledgeBadgeModalProps> = ({ pledgeData, onClose }) => {
  if (!pledgeData) return null;

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `I just pledged my vote for Engr. Tolulope Oredope (Bishop) for Social Secretary of Ikeja Club 1966! Join me in building connections and strengthening our community: https://bishop-campaign.vercel.app`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#043927]/95 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-xl bg-[#1A1A1A] border border-[#D4AF37] shadow-2xl p-6 sm:p-8 my-8 relative"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-[#D4AF37] p-2 bg-[#043927] border border-[#D4AF37]/40"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center space-y-2 mb-6">
            <span className="inline-flex items-center px-3 py-1 bg-[#D4AF37] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-[#1A1A1A]" /> Support Pledged Successfully
            </span>
            <h3 className="text-2xl font-serif text-white">
              Official Digital Supporter Pass
            </h3>
            <p className="text-xs text-white/70">
              Show your pride for Engr. Tolulope Oredope (Bishop) across Ikeja Club 1966!
            </p>
          </div>

          {/* Printable / Display Badge Card */}
          <div
            id="printable-pledge-badge"
            className="p-6 sm:p-8 bg-[#043927] border border-[#D4AF37] shadow-2xl relative text-left my-4"
          >
            {/* Top Badge Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/40">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 p-0.5 bg-[#1A1A1A] border border-[#D4AF37]/50 rounded-full shrink-0 shadow-md">
                  <img
                    src={ASSETS.ikejaCrest}
                    alt="Ikeja Club Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="w-12 h-12 p-0.5 bg-[#1A1A1A] border border-[#D4AF37]/50 rounded-full shrink-0 shadow-md">
                  <img
                    src={ASSETS.campaignLogo}
                    alt="Campaign Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div>
                  <h4 className="text-base font-serif text-white tracking-wide">
                    IKEJA CLUB 1966
                  </h4>
                  <p className="text-[9px] text-[#D4AF37] font-bold uppercase tracking-[0.2em]">
                    Elections 2026 • Social Directorate
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="px-2.5 py-1 bg-[#D4AF37] text-[#1A1A1A] text-[10px] font-extrabold uppercase tracking-widest">
                  OFFICIAL PASS
                </span>
              </div>
            </div>

            {/* Badge Body: Member details & Candidate endorsement */}
            <div className="py-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-[#1A1A1A] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-serif text-xl font-bold shrink-0">
                  {pledgeData.fullName.charAt(0)}
                </div>

                <div>
                  <p className="text-[9px] text-[#D4AF37] uppercase font-bold tracking-[0.2em]">
                    Pledged Supporter
                  </p>
                  <h5 className="text-xl font-serif text-white">
                    {pledgeData.fullName}
                  </h5>
                  <p className="text-xs text-white/80">
                    {pledgeData.membershipNumber ? `ID: ${pledgeData.membershipNumber}` : 'Financial Member'} • {pledgeData.section}
                  </p>
                </div>
              </div>

              {/* Endorsement Callout */}
              <div className="p-4 bg-[#1A1A1A] border border-[#D4AF37]/30 text-xs text-white/90">
                <p className="font-bold text-[#D4AF37] text-[10px] uppercase tracking-wider mb-0.5">Official Voting Pledge:</p>
                <p className="italic font-serif">
                  "I stand fully with <strong className="text-[#D4AF37]">Engr. Tolulope Oredope (Bishop)</strong> for Social Secretary of Ikeja Club 1966."
                </p>
              </div>

              {/* Footer row inside badge */}
              <div className="pt-2 flex items-center justify-between text-[10px] text-white/60 font-mono">
                <span>Date: {today}</span>
                <span className="text-[#D4AF37]">#BISHOP2026-VOTE</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={handlePrint}
              className="py-3 px-4 bg-[#043927] hover:bg-[#D4AF37] hover:text-[#1A1A1A] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37] flex items-center justify-center space-x-2 transition-all"
            >
              <Printer className="w-4 h-4 text-[#D4AF37]" />
              <span>Print Pass</span>
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="py-3 px-4 bg-[#043927] hover:bg-[#D4AF37] hover:text-[#1A1A1A] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37] flex items-center justify-center space-x-2 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Share WhatsApp</span>
            </button>

            <button
              onClick={onClose}
              className="py-3 px-4 bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider hover:bg-amber-300 transition-all"
            >
              <span>Done</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
