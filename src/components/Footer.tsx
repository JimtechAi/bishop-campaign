import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUp,
  Phone,
  MessageCircle,
  MapPin,
  ChevronRight,
  Shield,
  Sparkles,
  ExternalLink,
  Lock,
  FileText
} from 'lucide-react';
import { ASSETS, CANDIDATE_INFO } from '../data/campaignData';

interface FooterProps {
  onOpenVoteModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVoteModal }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const navLinks = [
    { name: 'Home', targetId: 'hero' },
    { name: 'About', targetId: 'about' },
    { name: 'Leadership', targetId: 'leadership' },
    { name: 'Vision', targetId: 'vision' },
    { name: 'Gallery', targetId: 'gallery' },
    { name: 'Contact', targetId: 'contact' },
  ];

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-white border-t border-[#D4AF37]/30 pt-16 pb-12 relative overflow-hidden">
      {/* Top Gold Bar Gradient Accent */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 4-Column Responsive Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/20">
          
          {/* Column 1: Campaign Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-5"
          >
            {/* Logos Header */}
            <div className="flex items-center space-x-3.5">
              {/* Campaign Logo */}
              <div className="w-12 h-12 p-0.5 bg-[#043927] border border-[#D4AF37]/60 rounded-xl shrink-0 shadow-lg">
                <img
                  src={ASSETS.campaignLogo}
                  alt="Campaign Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>

              {/* Ikeja Club 1966 Logo */}
              <div className="w-12 h-12 p-0.5 bg-[#043927] border border-[#D4AF37]/60 rounded-xl shrink-0 shadow-lg">
                <img
                  src={ASSETS.ikejaCrest}
                  alt="Ikeja Club 1966 Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-white tracking-wide leading-tight">
                  Vote Engr. Tolulope Oredope <span className="text-[#D4AF37] italic">(Bishop)</span>
                </h3>
                <p className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-[0.2em] mt-0.5">
                  Candidate for Social Secretary
                </p>
              </div>
            </div>

            {/* Campaign Statement */}
            <p className="text-xs text-white/80 leading-relaxed font-light">
              Committed to building stronger friendships, memorable experiences and a vibrant Ikeja Club community.
            </p>

            {/* Motto Pill */}
            <div className="p-3.5 bg-[#043927]/80 border border-[#D4AF37]/30 rounded-xl">
              <p className="text-[9px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                Campaign Theme
              </p>
              <p className="text-xs font-serif italic text-white/90 mt-0.5">
                "{CANDIDATE_INFO.motto}"
              </p>
            </div>
          </motion.div>

          {/* Column 2: Quick Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <h4 className="text-xs font-bold text-[#D4AF37] font-mono uppercase tracking-[0.2em] border-b border-[#D4AF37]/30 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleScrollTo(link.targetId)}
                    className="text-white/80 hover:text-[#D4AF37] flex items-center space-x-2 transition-colors duration-200 group text-left w-full"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 space-y-4"
          >
            <h4 className="text-xs font-bold text-[#D4AF37] font-mono uppercase tracking-[0.2em] border-b border-[#D4AF37]/30 pb-2">
              Contact Information
            </h4>
            
            <ul className="space-y-3 text-xs">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/60">Phone Hotline</p>
                  <a
                    href={`tel:${CANDIDATE_INFO.contact.phone.replace(/\s+/g, '')}`}
                    className="text-white/90 hover:text-[#D4AF37] transition-colors block"
                  >
                    {CANDIDATE_INFO.contact.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/60">WhatsApp</p>
                  <a
                    href={`https://wa.me/${CANDIDATE_INFO.contact.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 hover:text-[#D4AF37] transition-colors"
                  >
                    {CANDIDATE_INFO.contact.phone} (Direct Messenger)
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Column 4: Campaign Office & Secretariat */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 space-y-4"
          >
            <h4 className="text-xs font-bold text-[#D4AF37] font-mono uppercase tracking-[0.2em] border-b border-[#D4AF37]/30 pb-2">
              Campaign Office
            </h4>

            <div className="flex items-start space-x-3 text-xs">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/60">Ikeja Club Secretariat</p>
                <p className="text-white/90 leading-relaxed font-light">
                  {CANDIDATE_INFO.contact.address || 'Ikeja Club Complex, 23 Obafemi Awolowo Way, Ikeja, Lagos, Nigeria'}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => handleScrollTo('contact')}
                className="w-full py-3 bg-[#043927] hover:bg-[#D4AF37] hover:text-[#1A1A1A] text-[#D4AF37] font-bold text-[10px] uppercase tracking-wider border border-[#D4AF37]/50 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md group"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-[#1A1A1A]" />
                <span>Pledge Support Today</span>
              </button>
            </div>
          </motion.div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/70 gap-4">
          <p className="text-center md:text-left">
            © 2026 Vote Engr. Tolulope Oredope (Bishop). All Rights Reserved.
          </p>

          <p className="text-center text-white/80 font-medium">
            Design with Excellence by <span className="text-[#D4AF37] font-bold">Gbenga Ogunsanwo</span>
          </p>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-[#D4AF37] transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-[#D4AF37] transition-colors underline-offset-4 hover:underline"
            >
              Terms of Use
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy & Terms Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#043927]/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 sm:p-8 bg-[#1A1A1A] border border-[#D4AF37]/60 rounded-2xl shadow-2xl relative text-left"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-[#D4AF37] text-xl font-bold p-2"
              >
                ✕
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-[#043927] border border-[#D4AF37] rounded-lg text-[#D4AF37]">
                  {activeModal === 'privacy' ? <Lock className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-xl font-serif text-white">
                    {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
                  </h3>
                  <p className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-wider">
                    Official Campaign Notice • Ikeja Club 1966
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-white/80 leading-relaxed max-h-60 overflow-y-auto pr-2 border-t border-[#D4AF37]/20 pt-4">
                {activeModal === 'privacy' ? (
                  <>
                    <p>
                      The Campaign Committee for Engr. Tolulope Oredope (Bishop) respects the privacy of all Ikeja Club 1966 members.
                    </p>
                    <p>
                      Any personal information collected through this website, including phone numbers, email addresses, and support pledges, is kept strictly confidential and used solely for election communication and digital pass generation.
                    </p>
                    <p>
                      We do not share or sell member data to third parties.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      This website is the official campaign platform for Engr. Tolulope Oredope (Bishop), candidate for Social Secretary of Ikeja Club 1966.
                    </p>
                    <p>
                      All content, images, and manifesto materials are published in accordance with the electoral guidelines of Ikeja Club 1966.
                    </p>
                    <p>
                      Digital supporter badges generated on this platform are symbolic tokens of support for campaign purposes.
                    </p>
                  </>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 text-right">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-2.5 bg-[#D4AF37] text-[#1A1A1A] font-extrabold text-xs uppercase tracking-wider rounded-lg hover:bg-amber-300 transition-colors"
                >
                  Close Notice
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
};

