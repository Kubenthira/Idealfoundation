import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Target, Eye, Users, Heart, ClipboardCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  const { t } = useLanguage();

  const stats = [
    { value: "500+", label: t.about.stat1, desc: t.about.stat1Text, icon: <ClipboardCheck className="w-6 h-6 text-pink-600" /> },
    { value: "100+", label: t.about.stat2, desc: t.about.stat2Text, icon: <Heart className="w-6 h-6 text-pink-600" /> },
    { value: "15+", label: t.about.stat3, desc: t.about.stat3Text, icon: <Users className="w-6 h-6 text-pink-600" /> },
    { value: "100%", label: t.about.stat4, desc: t.about.stat4Text, icon: <Sparkles className="w-6 h-6 text-pink-600" /> }
  ];

  return (
    <section id="about" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-6 mb-10 lg:mb-0">
            <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase inline-block mb-3">Our Core Mission</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-6">
              {t.about.title}
            </h2>
            <div className="h-1 w-16 bg-pink-600 rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t.about.description}
            </p>
          </div>
          
          {/* Mission & Vision Cards */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div 
              className="p-6 bg-pink-50/40 rounded-xl border border-pink-100 flex gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center shrink-0">
                <Target className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.about.mission}</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{t.about.missionText}</p>
              </div>
            </motion.div>

            <motion.div 
              className="p-6 bg-pink-50/40 rounded-xl border border-pink-100 flex gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center shrink-0">
                <Eye className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{t.about.vision}</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{t.about.visionText}</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-10 border-t border-gray-100">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              className="p-6 bg-white rounded-xl border border-gray-100 text-center flex flex-col items-center hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mb-4">
                {stat.icon}
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold text-pink-600 mb-1 block">{stat.value}</span>
              <span className="text-base font-bold text-gray-900 mb-1 block">{stat.label}</span>
              <span className="text-xs text-gray-500">{stat.desc}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
