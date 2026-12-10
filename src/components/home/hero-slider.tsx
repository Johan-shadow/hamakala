'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

const slides = [
  {
    image: '/images/hero-honey.jpg',
    eyebrow: 'از کندوی کوهستان',
    title: 'عسل خالص کوهستان',
    description: 'عطر گیاهان وحشی و طعمی که هیچ شکر و افزودنی ندارد؛ مستقیم از زنبورداران محلی.',
    href: '/products/honey',
    cta: 'خرید عسل طبیعی',
  },
  {
    image: '/images/honey-pour.jpg',
    eyebrow: 'پخت روزانه',
    title: 'شیرینی تازه خوانساری',
    description: 'شیرینی سنتی با هل، گلاب و مغز تازه؛ همان طعم اصیل خانگی در بسته‌بندی بهداشتی.',
    href: '/products/sweets',
    cta: 'مشاهده شیرینی‌ها',
  },
  {
    image: '/images/raisins.jpg',
    eyebrow: 'دست‌چین از باغ',
    title: 'کشمش آفتابی طبیعی',
    description: 'بدون تیزاب و مواد نگهدارنده؛ خشک‌شده زیر آفتاب و بسته‌بندی‌شده در همان روز.',
    href: '/products/raisins',
    cta: 'خرید کشمش',
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[index];

  return (
    <section
      aria-label="معرفی هاما کالا"
      className="relative h-[540px] w-full overflow-hidden bg-light-primary md:h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.image}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute inset-0 bg-gradient-to-t from-light-primary/90 via-light-primary/45 to-light-primary/20"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-start justify-end gap-3 px-5 pb-16 pt-24 md:px-8 md:pb-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex max-w-lg flex-col items-start gap-2.5"
          >
            <span className="rounded-full border border-light-on-primary/25 bg-light-on-primary/10 px-3 py-1 font-label text-label-sm text-light-on-primary backdrop-blur-sm">
              {slide.eyebrow}
            </span>
            <h1 className="font-display text-display-lg leading-tight text-light-on-primary">
              {slide.title}
            </h1>
            <p className="max-w-md font-body text-body-lg leading-relaxed text-light-on-primary/85">
              {slide.description}
            </p>
            <Link
              href={slide.href}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-surface-container-lowest px-6 py-2.5 font-label text-label-lg text-light-primary shadow-sm transition-all hover:bg-honey-bright active:scale-[0.98]"
            >
              {slide.cta}
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-2 md:bottom-6">
        {slides.map((entry, slideIndex) => (
          <button
            key={entry.image}
            type="button"
            onClick={() => go(slideIndex)}
            aria-label={`نمایش اسلاید ${slideIndex + 1}`}
            aria-current={slideIndex === index}
            className={
              slideIndex === index
                ? 'h-1.5 w-6 rounded-full bg-light-surface-container-lowest transition-all duration-300'
                : 'h-1.5 w-1.5 rounded-full bg-light-surface-container-lowest/55 transition-all duration-300 hover:bg-light-surface-container-lowest/85'
            }
          />
        ))}
      </div>
    </section>
  );
}
