'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES } from '@/lib/catalog';
import { SiteHeader } from '@/components/SiteHeader';
import { SafeImage } from '@/components/SafeImage';

export function HomeHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = HERO_SLIDES[currentSlide];

  return (
    <section
      aria-label="اسلایدر معرفی"
      className="relative w-full h-[480px] md:h-[520px] overflow-hidden bg-light-surface-container-low"
    >
      <SiteHeader activeNav="home" variant="floating" />

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <SafeImage
            src={active.image}
            alt={active.alt}
            priority={currentSlide === 0}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/45 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-12 px-page-margin md:px-gutter-xl flex flex-col items-start gap-2.5 text-right">
            {currentSlide === 0 ? (
              <h1 className="font-display text-display-lg text-light-on-primary leading-tight text-balance max-w-xl">
                {active.title}
              </h1>
            ) : (
              <h2 className="font-display text-display-lg text-light-on-primary leading-tight text-balance max-w-xl">
                {active.title}
              </h2>
            )}
            <p className="font-body text-body-md text-light-on-primary/90 max-w-sm">
              {active.subtitle}
            </p>
            <Link
              href={active.href}
              className="mt-1 inline-flex items-center justify-center gap-2 min-h-11 px-gutter-lg py-2 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-honey-bright shadow-sm transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">{active.ctaLabel}</span>
              <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Subtle Pagination Dots above the Overlapping Sheet */}
      <div
        className="absolute bottom-9 inset-x-0 flex items-center justify-center gap-2 z-20"
        role="tablist"
        aria-label="اسلایدها"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`اسلاید ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isCurrent
                  ? 'w-5 bg-light-surface-container-lowest'
                  : 'w-1.5 bg-light-surface-container-lowest/55 hover:bg-light-surface-container-lowest/85'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
