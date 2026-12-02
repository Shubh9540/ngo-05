'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { NgoGalleryData, NgoGalleryItem } from '@/types/templates.types';

interface GalleryProps {
  data: NgoGalleryData;
}

function getSpanClasses(span: NgoGalleryItem['span']): string {
  switch (span) {
    case 'feature':
      return 'col-span-2 row-span-2';
    case 'wide':
      return 'col-span-2 row-span-1';
    case 'tall':
      return 'col-span-2 row-span-2 md:col-span-1 md:row-span-3';
    default:
      return 'col-span-1 row-span-1';
  }
}

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = data.items.length;

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activeItem = activeIndex !== null ? data.items[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-10">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--color-accent)]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] sm:text-sm">
              {data.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--color-accent)]" />
          </div>

          <h2 className="font-display-title mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[52px] xl:text-[56px]">
            <span>{data.titlePrefix}</span>{' '}
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
            {data.description}
          </p>
        </div>

        {/* 6-Column x 3-Row Bento Grid matching screenshot */}
        <div className="grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[160px] sm:gap-3.5 md:grid-cols-6">
          {data.items.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={item.imageAlt}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] ${getSpanClasses(item.span)}`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.imageAlt}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close gallery preview"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)] sm:right-6 sm:top-6"
          >
            <FiX className="h-6 w-6" />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)] sm:left-6 sm:h-12 sm:w-12"
          >
            <FiChevronLeft className="h-7 w-7" />
          </button>

          {/* Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
          >
            <div className="relative h-[65vh] w-full overflow-hidden rounded-2xl bg-black/40 shadow-2xl sm:h-[75vh]">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 px-2 text-center text-sm text-white/90">
              <span>{activeItem.imageAlt}</span>
              <span className="shrink-0 rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)] sm:right-6 sm:h-12 sm:w-12"
          >
            <FiChevronRight className="h-7 w-7" />
          </button>
        </div>
      )}
    </section>
  );
}
