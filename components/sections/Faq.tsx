'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { FaCommentDots, FaEnvelope } from 'react-icons/fa';
import { NgoFaqData } from '@/types/templates.types';

interface FaqProps {
  data: NgoFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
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

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Photo + Curved Seam + White Pill + Dark Teal Callout Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[var(--color-primary)] shadow-lg">
              <div className="relative h-64 w-full sm:h-72">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />

                {/* Smooth Concave Curve Transition */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 44"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-px left-0 h-10 w-full"
                >
                  <path
                    d="M0,4 C120,42 280,42 400,4 L400,44 L0,44 Z"
                    fill="var(--color-primary)"
                  />
                  <path
                    d="M0,4 C120,42 280,42 400,4"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Overlapping White Email Pill */}
              <div className="relative z-10 mx-auto -mt-8 flex w-fit max-w-[90%] items-center gap-3.5 rounded-full bg-white px-6 py-3 shadow-lg">
                <FaEnvelope className="h-6 w-6 shrink-0 text-[var(--color-accent)]" />
                <div className="text-left leading-tight">
                  <p className="text-xs font-bold text-[var(--color-heading)] sm:text-sm">
                    {data.cardBadge}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold sm:text-sm">
                    <span className="text-[var(--color-accent)]">
                      {data.cardEmailLabel}
                    </span>{' '}
                    <span className="text-[var(--color-heading)]">
                      {data.cardEmail}
                    </span>
                  </p>
                </div>
              </div>

              <div className="px-6 pb-7 pt-6 text-center text-white">
                <h3 className="font-display-title text-2xl font-extrabold text-white sm:text-[26px]">
                  <span>{data.cardTitlePrefix}</span>{' '}
                  <span className="text-[var(--color-accent)]">
                    {data.cardTitleAccent}
                  </span>{' '}
                  <span>{data.cardTitleSuffix}</span>
                </h3>

                <div className="mx-auto mt-3 h-[3px] w-16 rounded-full bg-[var(--color-accent)]" />

                <div className="mt-5 flex items-center gap-4 text-left">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white shadow-sm">
                    <FaCommentDots className="h-6 w-6" />
                  </div>
                  <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                    {data.cardDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-card)] text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                    }`}
                  >
                    <span className="font-display-title text-sm font-bold sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[var(--color-accent)] text-[var(--color-heading)]'
                          : 'bg-[var(--color-bg-soft)] text-[var(--color-accent)]'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="h-4 w-4" />
                      ) : (
                        <FiPlus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--color-border)] bg-white px-5 py-4 text-sm leading-relaxed text-[var(--color-text)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
