import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Award, Sparkles, Heart, Compass, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../data/campaignData';

interface LeadershipProps {
  onExploreVision?: () => void;
}

export const Leadership: React.FC<LeadershipProps> = ({ onExploreVision }) => {
  const handleScrollToVision = () => {
    if (onExploreVision) {
      onExploreVision();
    } else {
      const visionEl = document.getElementById('vision');
      if (visionEl) {
        visionEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const leadershipPillars = [
    {
      title: 'Service',
      icon: Shield,
      description:
        'Demonstrates dedication, consistency and a genuine willingness to serve every member of Ikeja Club with integrity and humility.',
      badge: 'Core Principle',
    },
    {
      title: 'Collaboration',
      icon: Users,
      description:
        'Encourages teamwork, inclusiveness and active participation, ensuring every member has a voice in building a stronger club community.',
      badge: 'Unity & Strength',
    },
    {
      title: 'Excellence',
      icon: Award,
      description:
        'Committed to delivering professionally organised social activities, memorable events and continuous improvement while preserving the traditions and prestige of Ikeja Club 1966.',
      badge: 'Prestige & Standard',
    },
  ];

  const stats = [
    {
      value: '8+',
      label: 'Years Active Member',
      description: 'Dedicated Ikeja Club Member',
      icon: Shield,
    },
    {
      value: '50+',
      label: 'Club Activities Supported',
      description: 'Social & Cultural Initiatives',
      icon: Sparkles,
    },
    {
      value: '100%',
      label: 'Community Engagement',
      description: 'Inclusive Member Participation',
      icon: Heart,
    },
    {
      value: '1 Goal',
      label: 'Vision for Every Member',
      description: 'Vibrant & Value-Driven Club',
      icon: Compass,
    },
  ];

  return (
    <section
      id="leadership"
      className="py-28 lg:py-36 bg-[#043927] bg-cover bg-center border-t border-[#D4AF37]/20 relative overflow-hidden"
      style={{ backgroundImage: `url(${ASSETS.heroBg})` }}
    >
      {/* Subtle Dark Emerald Overlay with Soft Blur */}
      <div className="absolute inset-0 bg-[#043927]/90 backdrop-blur-[2px]"></div>

      {/* Background Decorative Glow Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold py-1 border-b border-[#D4AF37]/30">
              LEADERSHIP PILLARS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight"
          >
            Leadership That <span className="text-[#D4AF37] italic">Inspires Confidence</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            A proven commitment to service, collaboration and excellence within Ikeja Club 1966.
          </motion.p>
        </div>

        {/* 3-Column Responsive Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {leadershipPillars.map((pillar, index) => {
            const IconComp = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative bg-[#1A1A1A]/85 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-2xl p-8 sm:p-9 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-[#D4AF37]/30 transition-all duration-300"></div>

                <div className="space-y-6 relative z-10">
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 bg-[#043927] border border-[#D4AF37]/50 group-hover:border-[#D4AF37] rounded-xl flex items-center justify-center text-[#D4AF37] shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D4AF37]/90 bg-[#043927]/80 border border-[#D4AF37]/30 px-3 py-1 rounded-full">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Card Title & Content */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif text-white group-hover:text-[#D4AF37] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Border Glow Line */}
                <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex items-center text-xs text-[#D4AF37] font-mono uppercase tracking-wider font-semibold group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-[#D4AF37]" />
                  <span>Pillar of Integrity</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Horizontal Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#1A1A1A]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-8 sm:p-10 shadow-2xl mb-16 relative overflow-hidden"
        >
          {/* Subtle Top & Bottom Gold Line Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-[#D4AF37]/20">
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center text-center ${
                    idx > 0 ? 'pt-6 sm:pt-0 sm:pl-6 lg:pl-8' : ''
                  }`}
                >
                  <div className="w-10 h-10 bg-[#043927] border border-[#D4AF37]/40 rounded-lg flex items-center justify-center text-[#D4AF37] mb-3 shadow-md">
                    <StatIcon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-[#D4AF37] tracking-tight">
                    {stat.value}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-white/60 font-mono uppercase tracking-wider mt-0.5">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Centred Call-To-Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center"
        >
          <button
            onClick={handleScrollToVision}
            className="px-10 py-4 bg-[#D4AF37] text-[#1A1A1A] hover:bg-amber-300 font-extrabold text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg shadow-xl hover:shadow-[#D4AF37]/25 hover:scale-105 inline-flex items-center space-x-3 group"
          >
            <span>Explore My Vision</span>
            <ArrowRight className="w-4 h-4 text-[#1A1A1A] group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};

