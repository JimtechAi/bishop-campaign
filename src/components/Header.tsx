import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, Vote, Phone, Award, Shield, Sparkles } from 'lucide-react';
import { ASSETS, CANDIDATE_INFO } from '../data/campaignData';

interface HeaderProps {
  onOpenVoteModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenVoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'leadership', 'vision', 'gallery', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Leadership', href: '#leadership', id: 'leadership' },
    { name: 'Vision', href: '#vision', id: 'vision' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main Glass Navigation Bar */}
      <motion.div
        animate={{
          scale: isScrolled ? 0.992 : 1,
          y: isScrolled ? 0 : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-[#043927]/95 backdrop-blur-md shadow-2xl py-2.5 border-b border-[#D4AF37]/30'
            : 'bg-[#043927]/85 backdrop-blur-sm py-4 border-b border-[#D4AF37]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center space-x-3.5 group cursor-pointer"
          >
            {/* Dual Logos: Ikeja Club Crest & Campaign Seal */}
            <div className="flex items-center space-x-2.5">
              {/* Ikeja Club Logo */}
              <div className="w-11 h-11 border border-[#D4AF37]/50 rounded-full p-0.5 bg-[#1A1A1A] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-md">
                <img
                  src={ASSETS.ikejaCrest}
                  alt="Ikeja Club Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              {/* Campaign Seal Logo */}
              <div className="w-11 h-11 border border-[#D4AF37]/50 rounded-full p-0.5 bg-[#1A1A1A] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-md">
                <img
                  src={ASSETS.campaignLogo}
                  alt="Campaign Logo - Engr. Tolulope Oredope (Bishop)"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>

            {/* Title & Candidate info */}
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="text-sm sm:text-base font-extrabold uppercase tracking-[0.15em] text-white group-hover:text-[#D4AF37] transition-colors">
                  Ikeja Club
                </span>
                <span className="text-[9px] px-1.5 py-0.5 bg-[#1A1A1A] text-[#D4AF37] font-mono border border-[#D4AF37]/30">
                  EST. 1966
                </span>
              </div>
              <span className="text-[10px] font-bold text-[#D4AF37] tracking-[0.2em] uppercase">
                ENGR. TOLULOPE OREDOPE <span className="text-white font-bold">(BISHOP)</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-[11px] uppercase tracking-widest font-bold">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-2 transition-colors ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-white/85 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onOpenVoteModal}
              className="relative overflow-hidden bg-[#D4AF37] text-[#1A1A1A] px-6 py-2.5 text-[11px] font-extrabold uppercase tracking-widest hover:bg-amber-300 transition-all shadow-lg hover:scale-[1.03] flex items-center space-x-2"
            >
              <Vote className="w-4 h-4 text-[#1A1A1A]" />
              <span>Vote for Bishop</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenVoteModal}
              className="sm:hidden px-3 py-1.5 bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center space-x-1 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Vote className="w-3.5 h-3.5" />
              <span>Vote</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-[#1A1A1A] text-[#D4AF37] hover:text-white border border-[#D4AF37]/30 focus:outline-none transition-transform hover:scale-[1.03]"
              aria-label="Toggle Navigation Menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#043927] border-b border-[#D4AF37]/30 shadow-2xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-3">
              <div className="pb-3 border-b border-[#D4AF37]/20 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-[0.2em]">
                    Candidate for Social Secretary
                  </p>
                  <p className="text-base font-serif font-bold text-white">Engr. Tolulope Oredope (Bishop)</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-[#D4AF37] p-0.5 bg-[#1A1A1A]">
                  <img
                    src={ASSETS.ikejaCrest}
                    alt="Ikeja Club Crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              <div className="grid gap-1 pt-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-center justify-between px-4 py-3 text-xs uppercase tracking-widest font-medium transition-all duration-200 ${
                      activeSection === link.id
                        ? 'bg-[#1A1A1A] text-[#D4AF37] border-l-2 border-[#D4AF37] font-bold shadow-inner'
                        : 'text-white/80 hover:bg-[#1A1A1A]/50 hover:text-[#D4AF37]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-[#D4AF37]" />
                  </a>
                ))}
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenVoteModal();
                  }}
                  className="w-full py-3.5 bg-[#D4AF37] text-[#1A1A1A] font-bold uppercase tracking-wider text-xs shadow-xl flex items-center justify-center space-x-2"
                >
                  <Vote className="w-4 h-4" />
                  <span>Vote & Pledge Support for Bishop</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
