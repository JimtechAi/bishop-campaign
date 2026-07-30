import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Download, Calendar, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, ASSETS } from '../data/campaignData';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeLightboxIndex = useMemo(
    () => filteredItems.findIndex((item) => item.id === activeLightboxItem?.id),
    [activeLightboxItem?.id, filteredItems],
  );

  const openItemAt = (index: number) => {
    const item = filteredItems[index];
    if (item) {
      setActiveLightboxItem(item);
    }
  };

  const goToNextItem = () => {
    if (!filteredItems.length) {
      return;
    }

    openItemAt((activeLightboxIndex + 1 + filteredItems.length) % filteredItems.length);
  };

  const goToPreviousItem = () => {
    if (!filteredItems.length) {
      return;
    }

    openItemAt((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  useEffect(() => {
    if (!activeLightboxItem) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightboxItem(null);
      }

      if (event.key === 'ArrowRight') {
        goToNextItem();
      }

      if (event.key === 'ArrowLeft') {
        goToPreviousItem();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxItem, activeLightboxIndex, filteredItems.length]);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'club_events', label: 'Club Events & Galas' },
    { id: 'fellowship', label: 'Fellowship & Lounges' },
    { id: 'campaign', label: 'Campaign Trail' },
    { id: 'community', label: 'Community Impact' },
  ];

  useEffect(() => {
    filteredItems.forEach((item) => {
      const preloader = new Image();
      preloader.src = item.imageUrl;
    });
  }, [filteredItems]);

  return (
    <section
      id="gallery"
      className="py-28 lg:py-36 bg-[#043927] bg-cover bg-center border-t border-[#D4AF37]/20 relative overflow-hidden"
      style={{ backgroundImage: `url(${ASSETS.heroBg})` }}
    >
      {/* Subtle Dark Emerald Overlay with Soft Blur */}
      <div className="absolute inset-0 bg-[#043927]/90 backdrop-blur-[2px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-extrabold py-1 border-b border-[#D4AF37]/30">
              FELLOWSHIP & MOMENTS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight"
          >
            Campaign & Event <span className="text-[#D4AF37] italic">Gallery</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/85 leading-relaxed font-light"
          >
            Capturing the rich fellowship, vibrant social gatherings, and memorable moments across Ikeja Club 1966.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${
                selectedCategory === cat.id
                  ? 'bg-[#D4AF37] text-[#1A1A1A] border-[#D4AF37]'
                  : 'bg-[#1A1A1A] text-white/80 border-[#D4AF37]/30 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.42, delay: index * 0.035 }}
                className="group relative bg-[#1A1A1A] border border-[#D4AF37]/30 hover:border-[#D4AF37] cursor-pointer aspect-[4/3] overflow-hidden transition-all duration-300 hover:shadow-[0_24px_60px_-32px_rgba(212,175,55,0.6)]"
                onClick={() => setActiveLightboxItem(item)}
              >
                <div className={`absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),rgba(212,175,55,0.08),rgba(255,255,255,0.04))] transition-opacity duration-300 ${loadedImages[item.id] ? 'opacity-0' : 'opacity-70 animate-pulse'}`} />
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading={index < 3 ? 'eager' : 'lazy'}
                  fetchPriority={index < 3 ? 'high' : 'auto'}
                  decoding="async"
                  onLoad={() => setLoadedImages((current) => ({ ...current, [item.id]: true }))}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-100"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/30 to-transparent" />

                {/* Dark Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-[#043927]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end border-t border-[#D4AF37]">
                  <div className="flex items-center justify-between text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider mb-1">
                    <span className="inline-flex items-center space-x-1">
                      <Tag className="w-3 h-3 text-[#D4AF37]" />
                      <span>{item.categoryLabel}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 text-white/60 font-mono">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h4 className="text-base font-serif text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-white/80 line-clamp-2 mt-1">
                    {item.description}
                  </p>

                  <div className="mt-3 flex items-center space-x-2 text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Enlarge Image</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#043927]/95 backdrop-blur-md"
            onTouchStart={(event) => {
              const touch = event.touches[0];
              (event.currentTarget as HTMLDivElement).dataset.startX = String(touch.clientX);
            }}
            onTouchEnd={(event) => {
              const startX = Number((event.currentTarget as HTMLDivElement).dataset.startX || '0');
              const endX = event.changedTouches[0]?.clientX ?? startX;
              const delta = endX - startX;

              if (delta > 40) {
                goToPreviousItem();
              } else if (delta < -40) {
                goToNextItem();
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-[#1A1A1A] border border-[#D4AF37] shadow-2xl relative flex flex-col md:flex-row overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-[#043927] text-[#D4AF37] hover:text-white border border-[#D4AF37] transition-transform hover:scale-105"
                aria-label="Close image viewer"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                onClick={goToPreviousItem}
                className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4AF37]/70 bg-[#043927]/90 p-2 text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                onClick={goToNextItem}
                className="absolute right-16 top-1/2 z-20 -translate-y-1/2 rounded-full border border-[#D4AF37]/70 bg-[#043927]/90 p-2 text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Left Image Display */}
              <div className="md:w-2/3 bg-black/60 flex items-center justify-center p-4 min-h-[300px]">
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.title}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className="max-h-[70vh] w-auto object-contain transition-opacity duration-300 opacity-100"
                  onLoad={() => setLoadedImages((current) => ({ ...current, [activeLightboxItem.id]: true }))}
                />
              </div>

              {/* Right Content Panel */}
              <div className="md:w-1/3 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-[#1A1A1A] border-l border-[#D4AF37]/30">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-[#D4AF37] text-[#1A1A1A] uppercase tracking-wider">
                      {activeLightboxItem.categoryLabel}
                    </span>
                    <span className="text-[10px] text-white/60 font-mono">
                      {activeLightboxItem.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-white">
                    {activeLightboxItem.title}
                  </h3>

                  <p className="text-xs text-white/80 leading-relaxed">
                    {activeLightboxItem.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D4AF37]/20 space-y-3">
                  <a
                    href={activeLightboxItem.imageUrl}
                    download={`IkejaClub_Campaign_${activeLightboxItem.id}.jpg`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-amber-300 transition-all duration-200 hover:scale-[1.01]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Image</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
