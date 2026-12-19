'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { Icon } from '@/components/ui/icon';
import { SiteHeader } from '@/components/layout/site-header';

const slides = [
  {
    image: '/images/home/hero-1.webp',
    alt: 'عسل طبیعی و خوراکی‌های اصیل خوانسار هاما کالا',
    title: 'طعم اصیل خوانسار به قیمت تولیدی',
    description: 'عسل طبیعی، نان خوانساری، مغز گردو، بادام، کشمش و آلو مستقیم از تولیدکنندگان خوانسار',
    href: '/products',
    cta: 'ورود به فروشگاه',
  },
  {
    image: '/images/home/hero-2.webp',
    alt: 'عسل گون انگبین طبیعی هاما کالا',
    title: 'عسل گون انگبین کوهستان',
    description:
      'طبیعی، ارگانیک و حرارت‌ندیده؛ قند پایین مناسب بیماران دیابتی در ظرف شیشه‌ای ۱۰۰۰ گرمی',
    href: '/products/asal-gavan',
    cta: 'مشاهده عسل گون',
  },
  {
    image: '/images/home/hero-3.webp',
    alt: 'نان سنتی خوانساری',
    title: 'نان سنتی خوانساری',
    description:
      'پخت اصیل با آرد گندم، زعفران و گلاب؛ دارای نشان سیب سلامت در بسته‌های ۱۴ و ۶۰ عددی',
    href: '/products/non-khansari',
    cta: 'مشاهده محصولات',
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
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="اسلایدر معرفی"
      className="relative h-[480px] w-full overflow-hidden bg-light-surface-container-low md:h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SiteHeader />

      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              active ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={!active}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={slideIndex === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/35 to-transparent"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-12 flex flex-col items-start gap-2.5 px-page-margin text-right md:bottom-16 md:gap-3 md:px-gutter-xl">
              {slideIndex === 0 ? (
                <h1 className="max-w-xl font-display text-display-lg leading-tight text-light-on-primary">
                  {slide.title}
                </h1>
              ) : (
                <h2 className="max-w-xl font-display text-display-lg leading-tight text-light-on-primary">
                  {slide.title}
                </h2>
              )}
              <p className="max-w-sm font-body text-body-md text-light-on-primary/90 md:max-w-md">
                {slide.description}
              </p>
              <Link
                href={slide.href}
                tabIndex={active ? 0 : -1}
                className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-surface-container-lowest px-gutter-lg py-2 font-label text-label-lg text-light-primary shadow-sm transition-all hover:bg-honey-bright active:scale-[0.98] md:min-h-12 md:px-gutter-xl md:py-2.5"
              >
                <span>{slide.cta}</span>
                <Icon name="arrow_back" className="text-[18px]" />
              </Link>
            </div>
          </div>
        );
      })}

      <div
        className="absolute inset-x-0 bottom-9 z-20 flex items-center justify-center gap-2 md:bottom-10"
        role="tablist"
        aria-label="اسلایدها"
      >
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => go(slideIndex)}
            aria-label={`اسلاید ${slideIndex + 1}`}
            aria-selected={slideIndex === index}
            role="tab"
            className={
              slideIndex === index
                ? 'h-1.5 w-5 rounded-full bg-light-surface-container-lowest transition-all duration-300 md:w-6'
                : 'h-1.5 w-1.5 rounded-full bg-light-surface-container-lowest/55 transition-all duration-300 hover:bg-light-surface-container-lowest/85'
            }
          />
        ))}
      </div>
    </section>
  );
}
