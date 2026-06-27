import React from 'react';
import { useLanguage } from '../LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
      <p>&copy; {new Date().getFullYear()} {t.hero.title}. All rights reserved.</p>
    </footer>
  );
};
