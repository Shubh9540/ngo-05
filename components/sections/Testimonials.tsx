'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import { FaQuoteRight, FaStar } from 'react-icons/fa';
import { LuHeartHandshake } from 'react-icons/lu';
import { NgoTestimonialsData, TestimonialItem } from '@/types/templates.types';

interface TestimonialsProps {
  data: NgoTestimonialsData;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="relative pt-14">
      <div className="relative rounded-2xl bg-[var(--color-card)] shadow-[0_14px_40px_rgba(11,74,82,0.12)] ring-1 ring-black/5">
        {/* Top-center overlapping avatar */}
        <div className="absolute -top-14 left-1/2 z-20 h-28 w-28 -translate-x-1/2 overflow-hidden rounded-full border-4 border-white bg-[var(--color-bg-soft)] shadow-md">
          <Image
            src={item.avatar}
            alt={item.avatarAlt}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        {/* Top-right yellow quote badge */}
        <div className="absolute -top-6 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-md ring-4 ring-white">
          <FaQuoteRight className="h-5 w-5" />
        </div>

        <div className="px-6 pb-4 pt-16 text-center sm:px-9">
          {/* Stars */}
          <div className="flex items-center justify-center gap-1.5 text-[var(--color-accent)]">
            {Array.from({ length: item.rating }).map((_, sIdx) => (
              <FaStar key={`star-${item.id}-${sIdx}`} className="h-4 w-4" />
            ))}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-heading)]/85 sm:text-base">
            “{item.quote}”
          </p>

          {/* Divider with Hands + Heart Emblem */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-[1px] flex-1 bg-slate-200" />
            <LuHeartHandshake className="h-6 w-6 shrink-0 text-[var(--color-primary)]" />
            <span className="h-[1px] flex-1 bg-slate-200" />
          </div>
        </div>

        {/* Bottom Wavy Dark Teal Name Banner */}
        <div className="relative overflow-hidden rounded-b-2xl bg-[var(--color-primary)] px-6 pb-5 pt-7 text-center text-white">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 28"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-0 h-5 w-full"
          >
            <path
              d="M0,0 L400,0 L400,12 C320,26 240,4 160,16 C80,28 30,8 0,14 Z"
              fill="#ffffff"
            />
          </svg>

          <p className="font-display-title relative z-10 text-lg font-extrabold text-white">
            {item.name}
          </p>
          <div className="relative z-10 mt-1 flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-7 bg-[var(--color-accent)]" />
            <p className="text-xs font-semibold text-white/90 sm:text-sm">
              {item.role}
            </p>
            <span className="h-[1.5px] w-7 bg-[var(--color-accent)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'center',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-16"
    >
      {/* Sweeping Right-Side Teal & Gold Curved Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[38%] max-w-[520px] lg:block"
      >
        <path
          d="M160,0 L500,0 L500,560 C380,610 240,540 160,420 C80,300 100,120 160,0 Z"
          fill="var(--color-accent)"
        />
        <path
          d="M190,0 L500,0 L500,520 C390,570 265,500 190,390 C115,280 130,115 190,0 Z"
          fill="var(--color-primary)"
        />
      </svg>

      {/* Subtle Bottom-Center Hands Holding Heart Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 160"
        fill="currentColor"
        className="pointer-events-none absolute bottom-0 left-[38%] hidden h-44 w-44 -translate-x-1/2 text-slate-200/70 lg:block"
      >
        <path d="M90 88C90 88 55 64 55 41C55 29 64 21 75 21C82 21 87 25 90 30C93 25 98 21 105 21C116 21 125 29 125 41C125 64 90 88 90 88Z" />
        <path d="M35 82C35 76 42 74 44 80L52 104L68 114C71 116 70 120 66 120H48L36 102V82ZM145 82C145 76 138 74 136 80L128 104L112 114C109 116 110 120 114 120H132L144 102V82ZM44 124H76V160H44V124ZM104 124H136V160H104V124Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <div className="relative lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fef3c7] px-4 py-1.5 text-sm font-bold text-[var(--color-heading)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] text-white">
                ”
              </span>
              <span>{data.eyebrow}</span>
            </span>

            <h2 className="font-display-title mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[52px] xl:text-[56px]">
              <span className="block">{data.titleLine1}</span>
              <span>
                {data.titleLine2Prefix}{' '}
                <span className="text-[var(--color-accent)]">
                  {data.titleAccent}
                </span>
              </span>
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[var(--color-accent)]" />

            <p className="mt-4 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              {data.description}
            </p>

            <Link
              href={data.ctaHref}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Card / Slider */}
          <div className="relative lg:col-span-7">
            {!isSlider ? (
              data.items[0] ? (
                <div className="mx-auto max-w-md">
                  <TestimonialCard item={data.items[0]} />
                </div>
              ) : null
            ) : (
              <div className="relative flex flex-col items-center">
                <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous testimonial"
                    className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-primary)]/40 bg-white text-[var(--color-primary)] shadow-sm transition-colors hover:bg-[var(--color-primary)] hover:text-white sm:flex"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>

                  <div
                    ref={emblaRef}
                    className="w-full max-w-[440px] overflow-hidden"
                  >
                    <div className="flex">
                      {data.items.map((item, idx) => (
                        <div
                          key={`${item.id}-${idx}`}
                          className="min-w-0 flex-[0_0_100%] px-2 pb-4"
                        >
                          <TestimonialCard item={item} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Next testimonial"
                    className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-md transition-colors hover:bg-[var(--color-primary)] hover:text-white sm:flex"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Arrows + Pagination Dots */}
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Previous testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-primary)]/40 bg-white text-[var(--color-primary)] shadow-sm sm:hidden"
                  >
                    <FiChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2.5">
                    {data.items.map((item, idx) => (
                      <button
                        key={`tdot-${item.id}-${idx}`}
                        type="button"
                        onClick={() => emblaApi?.scrollTo(idx)}
                        aria-label={`Testimonial ${idx + 1}`}
                        className={`h-3 w-3 rounded-full transition-colors ${
                          selectedIndex === idx
                            ? 'bg-[var(--color-accent)]'
                            : 'bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Next testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--color-primary)] shadow-md sm:hidden"
                  >
                    <FiChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
