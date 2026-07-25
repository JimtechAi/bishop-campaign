import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Share2,
  Quote,
  Sparkles,
  Vote,
  ExternalLink
} from 'lucide-react';
import { CANDIDATE_INFO } from '../data/campaignData';
import { PledgeData } from '../types';

interface ContactProps {
  onGenerateBadge: (data: PledgeData) => void;
}

export const Contact: React.FC<ContactProps> = ({ onGenerateBadge }) => {
  // Form State
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [showPledgeModal, setShowPledgeModal] = useState(false);

  // Pledge Form State
  const [pledgeData, setPledgeData] = useState<PledgeData>({
    fullName: '',
    membershipNumber: '',
    email: '',
    phone: '',
    section: 'General Member',
    endorsementNote: '',
    volunteerInterest: true,
  });

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!form.phone.trim()) newErrors.phone = 'Phone Number is required.';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required.';
    if (!form.message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        fullName: '',
        phone: '',
        subject: '',
        message: '',
      });
      setErrors({});
    }, 4500);
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeData.fullName || !pledgeData.phone) return;
    onGenerateBadge(pledgeData);
    setShowPledgeModal(false);
  };

  const contactCards = [
    {
      title: 'Campaign Office',
      icon: MapPin,
      subtitle: 'Secretariat & Headquarters',
      value: CANDIDATE_INFO.contact.address || 'Ikeja Club 1966 Complex, 23 Obafemi Awolowo Way, Ikeja, Lagos, Nigeria',
      actionLabel: 'Get Directions',
      actionUrl: 'https://maps.google.com/?q=Ikeja+Club+Lagos',
    },
    {
      title: 'Phone Number',
      icon: Phone,
      subtitle: 'Campaign Hotlines',
      value: CANDIDATE_INFO.contact.phone,
      actionLabel: 'Call Directly',
      actionUrl: `tel:${CANDIDATE_INFO.contact.phone.replace(/\s+/g, '')}`,
    },
    {
      title: 'WhatsApp',
      icon: MessageCircle,
      subtitle: 'Direct Campaign Messenger',
      value: `${CANDIDATE_INFO.contact.phone} (Instant WhatsApp Response)`,
      actionLabel: 'Chat on WhatsApp',
      actionUrl: `https://wa.me/${CANDIDATE_INFO.contact.phone.replace(/[^0-9]/g, '')}?text=Hello%20Engr.%20Bishop%20Campaign%20Team`,
    },
  ];

  return (
    <section
      id="contact"
      className="py-28 lg:py-36 bg-[#043927] border-t border-[#D4AF37]/20 relative overflow-hidden"
    >
      {/* Background Decorative Glow Effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold py-1 border-b border-[#D4AF37]/30">
              CONTACT & ENGAGEMENT
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight"
          >
            Let’s Build a <span className="text-[#D4AF37] italic">Stronger Ikeja Club</span> Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            Your ideas, encouragement and participation matter. We’d love to hear from you.
          </motion.p>
        </div>

        {/* Modern Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
          
          {/* Left Column: Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2 mb-2">
              <h3 className="text-2xl font-serif text-white">Reach Out Directly</h3>
              <p className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
                Connect with Engr. Tolulope Oredope (Bishop) & Campaign Secretariat
              </p>
            </div>

            {contactCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group relative bg-[#1A1A1A]/85 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#043927]/60 rounded-2xl p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle Top-Right Accent Glow */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-[#D4AF37]/30 transition-all"></div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#043927] border border-[#D4AF37]/50 rounded-xl flex items-center justify-center text-[#D4AF37] shrink-0 shadow-md group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-serif text-white group-hover:text-[#D4AF37] transition-colors">
                          {card.title}
                        </h4>
                        <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider">
                          {card.subtitle}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                        {card.value}
                      </p>

                      <div className="pt-2">
                        <a
                          href={card.actionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 text-xs text-[#D4AF37] font-semibold hover:text-white transition-colors group/link"
                        >
                          <span>{card.actionLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Supporter Digital Pass Button Banner */}
            <div className="p-6 bg-[#1A1A1A]/90 border border-[#D4AF37]/40 rounded-2xl shadow-xl space-y-3 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs font-serif font-bold text-white">Are You a Supporting Member?</p>
                <p className="text-[11px] text-white/70">Pledge your vote and generate your official digital supporter pass.</p>
              </div>
              <button
                onClick={() => setShowPledgeModal(true)}
                className="px-5 py-3 bg-[#D4AF37] text-[#1A1A1A] hover:bg-amber-300 font-extrabold text-[10px] uppercase tracking-wider rounded-lg shadow-md transition-all shrink-0 flex items-center space-x-2"
              >
                <Vote className="w-4 h-4 text-[#1A1A1A]" />
                <span>Pledge Support</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Premium Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-[#1A1A1A]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-2xl p-8 sm:p-10 shadow-2xl relative"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D4AF37]/20">
              <div>
                <h3 className="text-2xl font-serif text-white">Send a Message</h3>
                <p className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider mt-0.5">
                  Direct Enquiry & Suggestions
                </p>
              </div>
              <div className="w-10 h-10 bg-[#043927] border border-[#D4AF37]/40 rounded-lg flex items-center justify-center text-[#D4AF37]">
                <Send className="w-5 h-5" />
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center space-y-4 bg-[#043927] border border-[#D4AF37] rounded-xl shadow-2xl"
              >
                <CheckCircle2 className="w-14 h-14 text-[#D4AF37] mx-auto animate-bounce" />
                <h4 className="text-2xl font-serif text-white">Message Delivered Successfully!</h4>
                <p className="text-sm text-white/85 leading-relaxed max-w-md mx-auto">
                  Thank you for reaching out. Engr. Tolulope Oredope (Bishop) and the campaign team appreciate your valuable feedback and will respond promptly.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest">
                    • Ikeja Club 1966 Unity Drive •
                  </span>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                
                {/* Full Name Input */}
                <div className="relative">
                  <label className="block text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: '' });
                    }}
                    className={`w-full px-4 py-3.5 bg-[#043927]/90 border ${
                      errors.fullName ? 'border-red-500' : 'border-[#D4AF37]/40 focus:border-[#D4AF37]'
                    } rounded-lg text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone Number Input */}
                <div className="relative">
                  <label className="block text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 800 000 0000"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    className={`w-full px-4 py-3.5 bg-[#043927]/90 border ${
                      errors.phone ? 'border-red-500' : 'border-[#D4AF37]/40 focus:border-[#D4AF37]'
                    } rounded-lg text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all`}
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.phone}</p>
                  )}
                </div>

                {/* Subject Input */}
                <div className="relative">
                  <label className="block text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Social Event Suggestion / Campaign Encouragement"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: '' });
                    }}
                    className={`w-full px-4 py-3.5 bg-[#043927]/90 border ${
                      errors.subject ? 'border-red-500' : 'border-[#D4AF37]/40 focus:border-[#D4AF37]'
                    } rounded-lg text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.subject}</p>
                  )}
                </div>

                {/* Message Input */}
                <div className="relative">
                  <label className="block text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write your thoughts, suggestions or enquiry for Engr. Tolulope Oredope (Bishop)..."
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    className={`w-full px-4 py-3.5 bg-[#043927]/90 border ${
                      errors.message ? 'border-red-500' : 'border-[#D4AF37]/40 focus:border-[#D4AF37]'
                    } rounded-lg text-white text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] transition-all`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#D4AF37] via-amber-300 to-[#D4AF37] hover:brightness-110 text-[#1A1A1A] font-extrabold text-xs uppercase tracking-[0.2em] rounded-lg shadow-xl hover:shadow-[#D4AF37]/30 transition-all duration-300 flex items-center justify-center space-x-3 group"
                >
                  <Send className="w-4 h-4 text-[#1A1A1A] group-hover:translate-x-1 transition-transform" />
                  <span>Send Your Message</span>
                </button>

              </form>
            )}

            {/* Quick Action Buttons Below Form */}
            <div className="mt-8 pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center gap-4">
              <a
                href={`https://wa.me/${CANDIDATE_INFO.contact.phone.replace(/[^0-9]/g, '')}?text=Hello%20Engr.%20Bishop%20Campaign%20Team`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 py-3 px-4 bg-[#043927] hover:bg-[#D4AF37] hover:text-[#1A1A1A] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37]/50 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md group"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37] group-hover:text-[#1A1A1A] transition-colors" />
                <span>WhatsApp Campaign</span>
              </a>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'Bishop for Social Secretary',
                      text: 'Support Engr. Tolulope Oredope (Bishop) for Social Secretary, Ikeja Club 1966.',
                      url: window.location.href,
                    }).catch(() => {});
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Campaign website link copied to clipboard!');
                  }
                }}
                className="w-full sm:flex-1 py-3 px-4 bg-[#043927] hover:bg-[#D4AF37] hover:text-[#1A1A1A] text-[#D4AF37] font-bold text-xs uppercase tracking-wider border border-[#D4AF37]/50 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md group"
              >
                <Share2 className="w-4 h-4 text-[#D4AF37] group-hover:text-[#1A1A1A] transition-colors" />
                <span>Follow Campaign</span>
              </button>
            </div>

          </motion.div>

        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto pt-10 border-t border-[#D4AF37]/20 space-y-3"
        >
          <Quote className="w-8 h-8 text-[#D4AF37] mx-auto opacity-80" />
          <blockquote className="text-lg sm:text-xl font-serif italic text-white leading-relaxed">
            “Together, we can create a more vibrant, united and memorable Ikeja Club experience for every member.”
          </blockquote>
          <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] font-mono">
            — Engr. Tolulope Oredope (Bishop)
          </p>
        </motion.div>

      </div>

      {/* Modal for Pledge Support */}
      <AnimatePresence>
        {showPledgeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#043927]/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-6 sm:p-8 bg-[#1A1A1A] border border-[#D4AF37]/60 shadow-2xl rounded-2xl relative"
            >
              <button
                onClick={() => setShowPledgeModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-[#D4AF37] text-xl font-bold p-2"
              >
                ✕
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-[#043927] border border-[#D4AF37] rounded-lg text-[#D4AF37]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-white">Pledge Your Vote</h3>
                  <p className="text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
                    Generate Digital Supporter Pass
                  </p>
                </div>
              </div>

              <form onSubmit={handlePledgeSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chief Babatunde Oredope"
                    value={pledgeData.fullName}
                    onChange={(e) => setPledgeData({ ...pledgeData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#043927] border border-[#D4AF37]/40 rounded-lg text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 800 000 0000"
                      value={pledgeData.phone}
                      onChange={(e) => setPledgeData({ ...pledgeData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#043927] border border-[#D4AF37]/40 rounded-lg text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                      Membership No (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. IC-1966-248"
                      value={pledgeData.membershipNumber}
                      onChange={(e) => setPledgeData({ ...pledgeData, membershipNumber: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#043927] border border-[#D4AF37]/40 rounded-lg text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#D4AF37] hover:bg-amber-300 text-[#1A1A1A] font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-lg transition-colors"
                >
                  Generate Digital Pass
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

