'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';
import {
  LuGraduationCap,
  LuHeartHandshake,
  LuHeartPulse,
  LuLeaf,
} from 'react-icons/lu';
import { NgoCauseItem, NgoServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: NgoServicesData;
}

function renderCauseIcon(icon: NgoCauseItem['icon']) {
  switch (icon) {
    case 'community':
      return <LuHeartHandshake className="h-8 w-8 stroke-[1.8]" />;
    case 'education':
      return <LuGraduationCap className="h-8 w-8 stroke-[1.8]" />;
    case 'healthcare':
      return <LuHeartPulse className="h-8 w-8 stroke-[1.8]" />;
    case 'environment':
      return <LuLeaf className="h-8 w-8 stroke-[1.8]" />;
  }
}

function CauseCard({ item }: { item: NgoCauseItem }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--color-primary)] text-white shadow-md transition-transform duration-300 hover:-translate-y-1">
      <div className="relative h-48 w-full overflow-hidden sm:h-52">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="relative flex flex-1 flex-col items-center px-5 pb-6 pt-11 text-center">
        <div className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-primary-dark)] shadow-md ring-4 ring-white">
          {renderCauseIcon(item.icon)}
        </div>

        <h3 className="font-display-title text-lg font-bold text-white">
          {item.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function Services({ data }: ServicesProps) {
  const isSlider = data.items.length > 4;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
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
      id="causes"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--color-accent)]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] sm:text-sm">
              {data.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--color-accent)]" />
          </div>

          <h2 className="font-display-title mt-3 text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[52px] xl:text-[56px]">
            <span className="block">{data.titleLine1}</span>
            <span>
              {data.titleLine2Prefix}{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </span>
          </h2>
        </div>

        {!isSlider ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {data.items.map((item, idx) => (
              <CauseCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div className="relative">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="-ml-5 flex">
                {data.items.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
                  >
                    <CauseCard item={item} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous causes"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-heading)] shadow-sm transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                <FiChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2">
                {data.items.map((item, idx) => (
                  <button
                    key={`dot-${item.id}-${idx}`}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      selectedIndex === idx
                        ? 'w-7 bg-[var(--color-primary)]'
                        : 'w-2.5 bg-[var(--color-border)]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next causes"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-heading)] shadow-sm transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                <FiChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
