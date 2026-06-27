import React from 'react';
import { useLanguage } from '../LanguageContext';
import { ShieldCheck, Sparkles, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export const Pillars = () => {
  const { t } = useLanguage();

  const icons = [
    <ShieldCheck className="w-8 h-8 text-pink-600" />,
    <Sparkles className="w-8 h-8 text-pink-600" />,
    <GraduationCap className="w-8 h-8 text-pink-600" />
  ];

  const pillars = [
    { title: t.pillars.p1Title, desc: t.pillars.p1Desc },
    { title: t.pillars.p2Title, desc: t.pillars.p2Desc },
    { title: t.pillars.p3Title, desc: t.pillars.p3Desc }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.pillars.title}
          </h2>
          <div className="mt-4 h-1 w-20 bg-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              className="relative p-8 bg-pink-50/50 rounded-2xl border border-pink-100 hover:border-pink-300 transition-all duration-300 hover:shadow-lg group"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-sm border border-pink-100 mb-6 group-hover:scale-110 transition-transform">
                {icons[idx]}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
