import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Award, Heart, Sparkles, CheckCircle2, Quote, ArrowRight, Compass, User } from 'lucide-react';
import { CANDIDATE_INFO, MILESTONES, ASSETS } from '../data/campaignData';

interface AboutProps {
  onOpenManifestoModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenManifestoModal }) => {
  const [activeTab, setActiveTab] = useState<'bio' | 'journey' | 'values'>('bio');

  const coreValues = [
    {
      title: 'Integrity & Accountability',
      desc: 'Transparent budgeting, open social accounts, and direct member reporting for every club event.',
      icon: Shield,
    },
    {
      title: 'Engineering Excellence',
      desc: 'Applying project management standards to logistics, sound, seating, hygiene, and bar efficiency.',
      icon: Award,
    },
    {
      title: 'Inclusive Fellowship',
      desc: 'Treating every member — from founding elders to new inductees, spouses, and youth — with dignity.',
      icon: Heart,
    },
    {
      title: 'Creative Innovation',
      desc: 'Infusing modern digital convenience, top brand sponsorships, and fresh event concepts.',
      icon: Sparkles,
    },
  ];

  return (
    <section id="about" className="py-28 lg:py-36 bg-[#043927] border-t border-[#D4AF37]/20 relative overflow-hidden">
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Eyebrow & Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold py-1 border-b border-[#D4AF37]/30">
              ABOUT THE CANDIDATE
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight"
          >
            About Engr. Tolulope Oredope <span className="text-[#D4AF37] italic">(Bishop)</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            A respected member of Ikeja Club 1966 known for integrity, professionalism, humility, and unwavering dedication to service.
          </motion.p>
        </div>

        {/* Tab Selection Navigation for Additional Context */}
        <div className="flex justify-center mb-12">
          <div className="p-1.5 bg-[#1A1A1A]/90 backdrop-blur-md border border-[#D4AF37]/30 flex space-x-1.5 max-w-xl w-full shadow-lg rounded-xl">
            <button
              onClick={() => setActiveTab('bio')}
              className={`flex-1 py-3 px-3 text-[11px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center justify-center space-x-2 rounded-lg ${
                activeTab === 'bio'
                  ? 'bg-[#D4AF37] text-[#1A1A1A] shadow-md'
                  : 'text-white/80 hover:text-[#D4AF37] hover:bg-[#043927]'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Biography</span>
            </button>

            <button
              onClick={() => setActiveTab('journey')}
              className={`flex-1 py-3 px-3 text-[11px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center justify-center space-x-2 rounded-lg ${
                activeTab === 'journey'
                  ? 'bg-[#D4AF37] text-[#1A1A1A] shadow-md'
                  : 'text-white/80 hover:text-[#D4AF37] hover:bg-[#043927]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Milestones at the Club</span>
            </button>

            <button
              onClick={() => setActiveTab('values')}
              className={`flex-1 py-3 px-3 text-[11px] uppercase tracking-wider font-extrabold transition-all duration-200 flex items-center justify-center space-x-2 rounded-lg ${
                activeTab === 'values'
                  ? 'bg-[#D4AF37] text-[#1A1A1A] shadow-md'
                  : 'text-white/80 hover:text-[#D4AF37] hover:bg-[#043927]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Core Values</span>
            </button>
          </div>
        </div>

        {/* TAB 1: BIOGRAPHY (Modern Two-Column Responsive Layout) */}
        {activeTab === 'bio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Large Image Placeholder / Official Photo Container */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              {/* Outer Glow & Glassmorphism Card Wrapper */}
              <div className="relative p-3.5 bg-[#1A1A1A]/85 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden group">

                {/* Main Official Image */}
                <div className="relative overflow-hidden rounded-xl bg-[#043927] min-h-[420px] sm:min-h-[500px]">
                  <img
                    src={ASSETS.aboutPortrait}
                    alt="Engr. Tolulope Oredope (Bishop)"
                    referrerPolicy="no-referrer"
                    className="w-full h-[420px] sm:h-[520px] object-cover object-center rounded-xl border border-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-700 ease-out filter contrast-[1.03]"
                  />
                  {/* Subtle Gradient Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80"></div>

                  {/* Candidate Name Badge Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#1A1A1A]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-xl shadow-xl">
                    <p className="text-lg font-serif text-white">Engr. Tolulope Oredope</p>
                    <p className="text-xs text-[#D4AF37] font-mono uppercase tracking-widest mt-0.5">
                      "Bishop" • Candidate for Social Secretary
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Service Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#1A1A1A] p-5 border border-[#D4AF37] shadow-2xl rounded-xl hidden sm:block z-30"
              >
                <p className="text-3xl font-serif text-[#D4AF37]">8+ Years</p>
                <p className="text-[10px] uppercase tracking-widest text-white/90 font-mono mt-0.5">Active Club Member</p>
              </motion.div>
            </motion.div>

            {/* Right Column: Biography & Campaign Story */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Main Text Content */}
              <div className="space-y-5 text-white/90 leading-relaxed text-sm sm:text-base font-light">
                <p>
                  <strong className="text-white font-normal">Engr. Tolulope Oredope</strong>, popularly known as <span className="text-[#D4AF37] font-semibold italic">Bishop</span>, is a respected member of Ikeja Club 1966 who is known for integrity, professionalism, humility and dedication to service. Throughout his years of active participation in the club, he has consistently demonstrated leadership, teamwork and a genuine commitment to strengthening relationships among members.
                </p>

                <p>
                  As a candidate for Social Secretary, his vision is to build a more vibrant, inclusive and engaging social environment where every member feels valued and actively involved. He believes that memorable events, strong fellowship and effective communication are essential to sustaining the traditions and prestige of Ikeja Club 1966.
                </p>

                <p>
                  Through innovative social programmes, well-organised events and greater member participation, Bishop is committed to creating experiences that unite members, celebrate excellence and preserve the rich heritage of the club.
                </p>
              </div>

              {/* Premium Highlighted Quote Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative bg-[#1A1A1A]/90 backdrop-blur-md border-l-4 border-[#D4AF37] border-y border-r border-[#D4AF37]/30 p-6 sm:p-7 rounded-r-2xl shadow-xl overflow-hidden group"
              >
                {/* Background Subtle Gold Shine */}
                <div className="absolute top-0 right-0 p-4 opacity-10 text-[#D4AF37] pointer-events-none">
                  <Quote className="w-20 h-20" />
                </div>

                <div className="relative z-10 space-y-3">
                  <div className="flex items-center space-x-2 text-[#D4AF37]">
                    <Quote className="w-5 h-5 shrink-0" />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold font-mono">Campaign Commitment</span>
                  </div>
                  <blockquote className="text-base sm:text-lg font-serif italic text-white leading-relaxed">
                    “Together, we will build stronger friendships, unforgettable experiences and a more vibrant Ikeja Club community.”
                  </blockquote>
                  <p className="text-xs text-[#D4AF37] font-medium font-mono pt-1">
                    — Engr. Tolulope Oredope (Bishop)
                  </p>
                </div>
              </motion.div>

              {/* Luxury Gold Bordered Button */}
              <div className="pt-2">
                <button
                  onClick={onOpenManifestoModal}
                  className="px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1A1A] font-extrabold text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg flex items-center space-x-3 shadow-lg hover:shadow-[#D4AF37]/20 group"
                >
                  <span>Read Full Vision</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:text-[#1A1A1A] group-hover:translate-x-1 transition-all duration-300" />
                </button>
              </div>

            </motion.div>

          </div>
        )}

        {/* TAB 2: MILESTONES AT THE CLUB */}
        {activeTab === 'journey' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
              <h3 className="text-2xl font-serif text-white">
                Milestones at the Club
              </h3>
              <p className="text-xs text-white/70">
                Key positions held and unbroken record of service by Engr. Tolulope Oredope (Bishop) within Ikeja Club.
              </p>
            </div>

            <div className="relative border-l border-[#D4AF37]/30 ml-4 sm:ml-8 space-y-8 max-w-4xl mx-auto">
              {MILESTONES.map((m, idx) => (
                <div key={idx} className="relative pl-8 sm:pl-10 group">
                  <div className="absolute -left-[13px] top-1 w-6 h-6 bg-[#1A1A1A] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-mono text-[10px] font-bold">
                    {idx + 1}
                  </div>

                  <div className="p-6 bg-[#1A1A1A]/80 backdrop-blur-md border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 rounded-xl space-y-2 transition-colors shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-base font-serif text-white">{m.title}</h4>
                      <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-[#D4AF37] text-[#1A1A1A] rounded">
                        {m.category}
                      </span>
                    </div>
                    <p className="text-xs text-white/80 leading-relaxed">{m.description}</p>
                    <div className="pt-2 text-[11px] font-semibold text-[#D4AF37] flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Impact: {m.impact}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 3: CORE VALUES */}
        {activeTab === 'values' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="p-8 bg-[#1A1A1A]/80 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-xl space-y-4 transition-all shadow-lg"
                >
                  <div className="w-10 h-10 bg-[#043927] border border-[#D4AF37] rounded-lg flex items-center justify-center text-[#D4AF37]">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-serif text-white">{val.title}</h4>
                  <p className="text-white/80 text-xs leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </motion.div>
        )}

      </div>
    </section>
  );
};

