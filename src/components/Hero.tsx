import React from 'react';
import { useLanguage } from '../LanguageContext';
import { motion } from 'motion/react';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden bg-gradient-to-br from-pink-50 via-white to-pink-50">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-pink-200 opacity-30 blur-3xl mix-blend-multiply"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-fuchsia-200 opacity-30 blur-3xl mix-blend-multiply"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center md:max-w-4xl md:mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-pink-100 text-pink-700 text-sm font-semibold tracking-wider mb-6 uppercase">
              Non-Profit Organization
            </span>
          </motion.div>
          <motion.h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            className="mt-4 max-w-2xl text-xl text-gray-600 sm:mx-auto lg:text-2xl mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="#about"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-pink-600 hover:bg-pink-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {t.hero.cta}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-pink-100 text-lg font-medium rounded-full text-pink-600 bg-white hover:bg-pink-50 transition-colors shadow-sm"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
