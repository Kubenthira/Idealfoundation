import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import logoImg from '../assets/images/logo.png';

export const Hero = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlaying = () => {
      setOpacity(1);
      setIsVideoLoaded(true);
    };

    video.addEventListener('playing', handlePlaying);
    video.addEventListener('canplay', handlePlaying);

    // If video is already loaded/playing
    if (video.readyState >= 3) {
      setOpacity(1);
      setIsVideoLoaded(true);
    }

    video.play().catch(err => {
      console.log("Video playback blocked or failed:", err);
      // In case of error/blocked autoplay, let's still set opacity to 1 so the user can see the first frame/controls
      setOpacity(1);
    });

    return () => {
      if (video) {
        video.removeEventListener('playing', handlePlaying);
        video.removeEventListener('canplay', handlePlaying);
      }
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full overflow-hidden bg-white flex flex-col justify-between"
    >
      {/* Background Video Layer (z-0) - full-bleed for elegant atmospheric backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {!isVideoLoaded && (
          <div className="absolute inset-0 bg-neutral-50 animate-pulse transition-opacity duration-500" />
        )}
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          muted
          playsInline
          autoPlay
          loop={true}
          className="absolute w-full h-full object-cover transition-opacity duration-1000 ease-out"
          style={{
            opacity: opacity,
          }}
        />
        {/* Soft gradient overlay to keep text highly legible while keeping the video visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/30 to-white/95 pointer-events-none" />
      </div>


      {/* Inline Navigation Bar (z-10) */}
      <nav className="relative w-full z-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 flex justify-between items-center">
          {/* Elegant Refined Logo Group */}
          <div 
            onClick={() => handleScrollTo('home')} 
            className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none group shrink-0"
          >
            <div className="relative shrink-0">
              <img 
                src={logoImg} 
                alt="Ideal Foundation Logo" 
                className="h-9 sm:h-11 w-auto rounded-xl shadow-md border border-neutral-100 transition-transform duration-300 group-hover:scale-105 shrink-0"
                onError={(e) => {
                  console.error("Hero logo failed to load", e);
                }}
              />
              <div className="absolute inset-0 rounded-xl bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col shrink-0">
              <span className="font-serif text-xl sm:text-2xl md:text-3xl tracking-tight text-neutral-900 font-normal leading-none">
                Ideal Foundation
              </span>
              <span className="text-[8px] sm:text-[10px] font-semibold text-[#6F6F6F] tracking-widest uppercase mt-0.5 sm:mt-1 font-sans">
                Trichy, Tamil Nadu
              </span>
            </div>
          </div>

          {/* Nav Menu Items */}
          <div className="hidden lg:flex items-center space-x-8 font-sans">
            <button 
              onClick={() => handleScrollTo('home')} 
              className="text-sm font-semibold text-black hover:opacity-75 transition-opacity"
            >
              {t.nav.home}
            </button>
            <button 
              onClick={() => handleScrollTo('about')} 
              className="text-sm font-semibold text-[#6F6F6F] hover:text-black transition-colors"
            >
              {t.nav.about}
            </button>
            <button 
              onClick={() => handleScrollTo('events')} 
              className="text-sm font-semibold text-[#6F6F6F] hover:text-black transition-colors"
            >
              {t.nav.events}
            </button>
            <button 
              onClick={() => handleScrollTo('schemes')} 
              className="text-sm font-semibold text-[#6F6F6F] hover:text-black transition-colors"
            >
              {t.nav.schemes}
            </button>
            <button 
              onClick={() => handleScrollTo('gallery')} 
              className="text-sm font-semibold text-[#6F6F6F] hover:text-black transition-colors"
            >
              {t.nav.gallery}
            </button>
            <button 
              onClick={() => handleScrollTo('contact')} 
              className="text-sm font-semibold text-[#6F6F6F] hover:text-black transition-colors"
            >
              {t.nav.contact}
            </button>
          </div>

          {/* Language Toggle & CTA Button */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-xs font-semibold font-sans bg-neutral-50 hover:bg-pink-50 border border-neutral-200/50 text-neutral-800 hover:text-pink-700 transition-all cursor-pointer active:scale-95 shrink-0"
              aria-label="Toggle Language"
            >
              <span className="text-pink-600 font-bold text-sm">🌐</span>
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-850 hover:scale-103 active:scale-97 transition-all duration-200 shadow-sm shrink-0"
            >
              {t.nav.contact}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Hero Content (z-10) */}
      <div 
        className="relative flex-1 flex flex-col items-center justify-center text-center px-6 z-10 w-full"
        style={{ 
          paddingTop: 'calc(6rem - 75px)', 
          paddingBottom: '8rem' 
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          {/* Headline with custom aesthetic spacing & italic style */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[0.95] tracking-[-2.46px] text-black max-w-5xl animate-fade-rise">
            {language === 'en' ? (
              <>
                Empowering <span className="italic text-[#6F6F6F] font-normal">lives,</span> restoring <span className="italic text-[#6F6F6F] font-normal">hope.</span>
              </>
            ) : (
              <>
                வாழ்வை <span className="italic text-[#6F6F6F] font-normal">மேம்படுத்தி,</span> நம்பிக்கை <span className="italic text-[#6F6F6F] font-normal">விதைப்போம்.</span>
              </>
            )}
          </h1>

          {/* Description */}
          <p className="font-sans text-base sm:text-lg lg:text-xl text-[#6F6F6F] max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
            {t.hero.subtitle}
          </p>

          {/* Hero CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-rise-delay-2">
            <button
              onClick={() => handleScrollTo('contact')}
              className="font-sans rounded-full px-12 py-4 text-sm sm:text-base font-bold text-white bg-black hover:scale-103 active:scale-97 transition-all duration-200 shadow-xl shadow-black/10 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
