import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { Image as ImageIcon, X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import all 10 uploaded images
import event1img1 from '../assets/images/event1img1.jpeg';
import event1img2 from '../assets/images/event1img2.jpeg';
import event1img3 from '../assets/images/event1img3.jpeg';
import event2img1 from '../assets/images/event2img1.jpeg';
import event2img2 from '../assets/images/event2img2.jpeg';
import event2img3 from '../assets/images/event2img3.jpeg';
import event2img4 from '../assets/images/event2img4.jpeg';
import event3img1 from '../assets/images/event3img1.jpeg';
import event3img2 from '../assets/images/event3img2.jpeg';
import event3img3 from '../assets/images/event3img3.jpeg';

export const Gallery = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'events' | 'community'>('all');
  const [selectedImgIdx, setSelectedImgIdx] = useState<number | null>(null);

  const galleryItems = [
    { id: 1, category: 'community', title: 'Sanitation Worker Honoring', desc: 'Srirangam Sanitation Workers', img: event1img1 },
    { id: 2, category: 'events', title: 'Labor Day Event Sweets Distribution', desc: 'Honoring Sanitation Workers', img: event1img2 },
    { id: 3, category: 'community', title: 'Sweets & Shawl Presentation', desc: 'Labor Day Celebration', img: event1img3 },
    { id: 4, category: 'events', title: 'Welfare Card Distribution Ceremony', desc: 'Neduntheru, Srirangam', img: event2img1 },
    { id: 5, category: 'events', title: 'Former Chairperson Mr. Durairaj presiding', desc: 'Distributing Welfare Cards', img: event2img2 },
    { id: 6, category: 'events', title: 'Beneficiary Card Registration', desc: 'Welfare Card Distribution', img: event2img3 },
    { id: 7, category: 'events', title: 'Community Card Distribution Gathering', desc: 'Welfare Board Membership Campaign', img: event2img4 },
    { id: 8, category: 'events', title: 'Labor Day Registration Camp', desc: 'Srirangam Girls Higher Secondary School', img: event3img1 },
    { id: 9, category: 'events', title: 'Women Unorganized Workers Camp', desc: 'Srirangam Girls High School Drive', img: event3img2 },
    { id: 10, category: 'events', title: 'Registration Campaign Drive', desc: 'Tamil Nadu Unorganized Labor Support', img: event3img3 }
  ];

  const filteredItems = galleryItems.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <section id="gallery" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase inline-block mb-3">Our Moments</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {t.gallery.description}
          </p>
          <p className="mt-2 text-xs text-pink-500 italic animate-pulse">
            {t.gallery.lightboxHint}
          </p>
          <div className="mt-4 h-1 w-20 bg-pink-600 mx-auto rounded-full"></div>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
              activeFilter === 'all'
                ? 'bg-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.gallery.filterAll}
          </button>
          <button
            onClick={() => setActiveFilter('events')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
              activeFilter === 'events'
                ? 'bg-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.gallery.filterEvents}
          </button>
          <button
            onClick={() => setActiveFilter('community')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
              activeFilter === 'community'
                ? 'bg-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.gallery.filterCommunity}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 cursor-pointer shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300"
                onClick={() => setSelectedImgIdx(item.id)}
              >
                {/* Real Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Always visible description overlay bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 text-white">
                  <p className="text-sm font-bold truncate">{item.title}</p>
                  <p className="text-xs text-gray-200 truncate mt-0.5">{item.desc}</p>
                </div>

                {/* Hover zoom overlay */}
                <div className="absolute inset-0 bg-pink-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn className="w-4 h-4 text-pink-600" />
                    <span className="text-xs font-bold text-gray-800">Zoom In</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImgIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-md"
              onClick={() => setSelectedImgIdx(null)}
            >
              <button
                onClick={() => setSelectedImgIdx(null)}
                className="absolute top-4 right-4 bg-white/15 hover:bg-white/25 text-white p-3 rounded-full transition-colors z-50 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl p-4 md:p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-gray-950">
                  <img
                    src={galleryItems.find(item => item.id === selectedImgIdx)?.img}
                    alt={galleryItems.find(item => item.id === selectedImgIdx)?.title}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-4 md:mt-6 px-2">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-pink-50 text-pink-700 uppercase tracking-widest mb-2">
                    {galleryItems.find(item => item.id === selectedImgIdx)?.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-gray-900">
                    {galleryItems.find(item => item.id === selectedImgIdx)?.title}
                  </h3>
                  <p className="text-gray-600 mt-2 text-sm md:text-base">
                    {galleryItems.find(item => item.id === selectedImgIdx)?.desc}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
