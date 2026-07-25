import React from 'react';
import { motion } from 'motion/react';
import {
  CalendarCheck,
  Users,
  MessageSquare,
  Heart,
  Briefcase,
  ShieldCheck,
  Quote,
  ArrowRight,
  Send,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { ASSETS } from '../data/campaignData';

interface VisionProps {
  onOpenManifestoModal: () => void;
  onContactCampaign?: () => void;
}

export const Vision: React.FC<VisionProps> = ({ onOpenManifestoModal, onContactCampaign }) => {
  const handleContactClick = () => {
    if (onContactCampaign) {
      onContactCampaign();
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const manifestoCards = [
    {
      title: 'Memorable Social Events',
      icon: CalendarCheck,
      description:
        'Organise well-planned social programmes that strengthen friendships and encourage greater participation among members.',
      badge: 'Pillar 01',
    },
    {
      title: 'Inclusive Membership',
      icon: Users,
      description:
        'Promote activities that ensure every member feels welcomed, respected and actively involved in club life.',
      badge: 'Pillar 02',
    },
    {
      title: 'Better Communication',
      icon: MessageSquare,
      description:
        'Improve communication by keeping members informed about upcoming events, activities and opportunities for engagement.',
      badge: 'Pillar 03',
    },
    {
      title: 'Youth & Family Engagement',
      icon: Heart,
      description:
        'Introduce programmes that encourage stronger participation from younger members and families while preserving the traditions of Ikeja Club 1966.',
      badge: 'Pillar 04',
    },
    {
      title: 'Strategic Partnerships',
      icon: Briefcase,
      description:
        'Foster partnerships and collaborations that enhance the quality and impact of club events and activities.',
      badge: 'Pillar 05',
    },
    {
      title: 'Preserving Our Heritage',
      icon: ShieldCheck,
      description:
        'Uphold the values, traditions and prestige of Ikeja Club 1966 while embracing fresh ideas that benefit the entire membership.',
      badge: 'Pillar 06',
    },
  ];

  return (
    <section
      id="vision"
      className="py-28 lg:py-36 bg-[#043927] bg-cover bg-center border-t border-[#D4AF37]/20 relative overflow-hidden"
      style={{ backgroundImage: `url(${ASSETS.heroBg})` }}
    >
      {/* Subtle Dark Emerald Overlay with Soft Blur */}
      <div className="absolute inset-0 bg-[#043927]/90 backdrop-blur-[2px]"></div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold py-1 border-b border-[#D4AF37]/30">
              VISION & MANIFESTO
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight"
          >
            A Vision for a Stronger, <span className="text-[#D4AF37] italic">More Connected</span> Ikeja Club
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            Building stronger friendships, memorable experiences and a vibrant club culture through purposeful leadership and inclusive engagement.
          </motion.p>
        </div>

        {/* 6 Manifesto Cards Grid (3x2 Desktop, Stacked Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {manifestoCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#1A1A1A]/85 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Decorative Top Right Ambient Glow */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-[#D4AF37]/30 transition-all duration-300"></div>

                <div className="space-y-5 relative z-10">
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 p-3 bg-[#043927] border border-[#D4AF37]/50 group-hover:border-[#D4AF37] rounded-xl flex items-center justify-center text-[#D4AF37] shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D4AF37]/90 bg-[#043927]/80 border border-[#D4AF37]/30 px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>

                  {/* Card Title & Description */}
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-serif text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Subtle Accent Line on Card Footer */}
                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15 flex items-center text-[11px] text-[#D4AF37] font-mono uppercase tracking-wider font-semibold opacity-90 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#D4AF37]" />
                  <span>Strategic Manifesto Goal</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full-Width Premium Quote Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-r from-[#043927] via-[#0A4D36] to-[#043927] border-2 border-[#D4AF37]/50 rounded-2xl p-8 sm:p-12 shadow-2xl mb-16 overflow-hidden group text-center"
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37] pointer-events-none rounded-tl-xl"></div>
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#D4AF37] pointer-events-none rounded-tr-xl"></div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#D4AF37] pointer-events-none rounded-bl-xl"></div>
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37] pointer-events-none rounded-br-xl"></div>

          {/* Background Quote Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none text-[#D4AF37]">
            <Quote className="w-64 h-64" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto space-y-4">
            <Quote className="w-10 h-10 text-[#D4AF37] mx-auto opacity-90" />
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-serif italic text-white leading-relaxed">
              “Leadership is about bringing people together, creating lasting memories and leaving every member proud to belong.”
            </blockquote>
            <div className="pt-2">
              <p className="text-sm font-bold text-[#D4AF37] uppercase tracking-[0.2em] font-mono">
                — Engr. Tolulope Oredope (Bishop)
              </p>
              <p className="text-[11px] text-white/70 uppercase tracking-widest font-mono mt-0.5">
                Candidate for Social Secretary • Ikeja Club 1966
              </p>
            </div>
          </div>
        </motion.div>

        {/* Centered Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <button
            onClick={onOpenManifestoModal}
            className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#1A1A1A] hover:bg-amber-300 font-extrabold text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg shadow-xl hover:shadow-[#D4AF37]/25 hover:scale-105 inline-flex items-center justify-center space-x-3 group"
          >
            <BookOpen className="w-4 h-4 text-[#1A1A1A]" />
            <span>Join the Vision</span>
            <ArrowRight className="w-4 h-4 text-[#1A1A1A] group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <button
            onClick={handleContactClick}
            className="w-full sm:w-auto px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1A1A] font-extrabold text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg shadow-lg hover:shadow-[#D4AF37]/20 inline-flex items-center justify-center space-x-3 group"
          >
            <Send className="w-4 h-4 text-[#D4AF37] group-hover:text-[#1A1A1A] transition-colors" />
            <span>Contact the Campaign</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
};

