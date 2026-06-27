import React from 'react';
import { useLanguage } from '../LanguageContext';
import { HeartPulse, Award, ShieldAlert, FileText } from 'lucide-react';
import { motion } from 'motion/react';

export const Schemes = () => {
  const { t } = useLanguage();

  const schemes = [
    {
      title: t.schemes.s1Title,
      desc: t.schemes.s1Desc,
      icon: <ShieldAlert className="w-6 h-6 text-pink-600" />
    },
    {
      title: t.schemes.s2Title,
      desc: t.schemes.s2Desc,
      icon: <Award className="w-6 h-6 text-pink-600" />
    },
    {
      title: t.schemes.s3Title,
      desc: t.schemes.s3Desc,
      icon: <HeartPulse className="w-6 h-6 text-pink-600" />
    },
    {
      title: t.schemes.s4Title,
      desc: t.schemes.s4Desc,
      icon: <FileText className="w-6 h-6 text-pink-600" />
    }
  ];

  return (
    <section id="schemes" className="py-20 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.schemes.title}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {t.schemes.subtitle}
          </p>
          <div className="mt-4 h-1 w-20 bg-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {schemes.map((scheme, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="w-12 h-12 rounded-lg bg-pink-50 flex items-center justify-center mb-6">
                {scheme.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{scheme.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{scheme.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
