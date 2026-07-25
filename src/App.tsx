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
import { CampaignQuickActions, CampaignShareDock } from './components/CampaignTools';
import { AnalyticsBootstrap } from './components/AnalyticsBootstrap';
import { CampaignLoadingScreen, ScrollProgressBar } from './components/PageChrome';
import { PledgeData } from './types';

export default function App() {
  const [activePledgeData, setActivePledgeData] = useState<PledgeData | null>(null);
  const [manifestoModalOpen, setManifestoModalOpen] = useState<boolean>(false);
  const [loadingComplete, setLoadingComplete] = useState(false);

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.18em] focus:text-[#1A1A1A]"
      >
        Skip to content
      </a>

      <AnalyticsBootstrap />
      <ScrollProgressBar />
      {!loadingComplete && <CampaignLoadingScreen onComplete={() => setLoadingComplete(true)} />}

      {/* Fixed Sticky Header */}
      <Header onOpenVoteModal={handleOpenVoteModal} />

      {/* Main Campaign Sections in Strict Required Order */}
      <main id="main-content">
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
      <CampaignShareDock />
      <CampaignQuickActions />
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
