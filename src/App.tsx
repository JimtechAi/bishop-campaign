import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Leadership } from './components/Leadership';
import { Vision } from './components/Vision';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { PledgeBadgeModal } from './components/PledgeBadgeModal';
import { ManifestoModal } from './components/ManifestoModal';
import { PledgeData } from './types';

export default function App() {
  const [activePledgeData, setActivePledgeData] = useState<PledgeData | null>(null);
  const [manifestoModalOpen, setManifestoModalOpen] = useState<boolean>(false);

  const handleOpenVoteModal = () => {
    // Smooth scroll to contact section
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGenerateBadge = (data: PledgeData) => {
    setActivePledgeData(data);
  };

  return (
    <div className="min-h-screen bg-[#043927] text-white font-sans selection:bg-[#D4AF37] selection:text-[#1A1A1A]">
      {/* Fixed Sticky Header */}
      <Header onOpenVoteModal={handleOpenVoteModal} />

      {/* Main Campaign Sections in Strict Required Order */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenVoteModal={handleOpenVoteModal}
          onOpenManifestoModal={() => setManifestoModalOpen(true)}
        />

        {/* 2. About Bishop Section */}
        <About onOpenManifestoModal={() => setManifestoModalOpen(true)} />

        {/* 3. Leadership Section */}
        <Leadership />

        {/* 4. Vision & 5 Pillars Section */}
        <Vision onOpenManifestoModal={() => setManifestoModalOpen(true)} />

        {/* 5. Campaign & Event Gallery Section */}
        <Gallery />

        {/* 6. Contact & Pledge Section */}
        <Contact onGenerateBadge={handleGenerateBadge} />
      </main>

      {/* 7. Footer Section */}
      <Footer onOpenVoteModal={handleOpenVoteModal} />

      {/* Modals & Floating Elements */}
      <FloatingWhatsApp />
      <ScrollToTop />

      <PledgeBadgeModal
        pledgeData={activePledgeData}
        onClose={() => setActivePledgeData(null)}
      />

      <ManifestoModal
        isOpen={manifestoModalOpen}
        onClose={() => setManifestoModalOpen(false)}
        onOpenVoteModal={handleOpenVoteModal}
      />
    </div>
  );
}
