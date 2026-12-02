'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiMenu, FiX, FiArrowRight, FiHeart } from 'react-icons/fi';
import { NgoHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: NgoHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-bg-main)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link href="/#hero" className="relative flex shrink-0 items-center">
          <Image
            src={data.logo}
            alt={data.logoAlt}
            width={220}
            height={64}
            unoptimized
            priority
            className="h-12 w-auto object-contain sm:h-14 lg:h-16"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
          {data.navLinks.map((link, idx) => (
            <Link
              key={`${link.id}-${idx}`}
              href={link.href}
              className="text-base font-semibold text-[var(--color-heading)] transition-colors hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={data.donateHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-heading)] shadow-sm transition-all hover:brightness-95"
          >
            <span>{data.donateLabel}</span>
            <FiHeart className="h-4 w-4" />
          </Link>
          <Link
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <span>{data.ctaLabel}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-heading)] lg:hidden"
        >
          {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-bg-main)] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {data.navLinks.map((link, idx) => (
              <Link
                key={`mobile-${link.id}-${idx}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-[var(--color-heading)] transition-colors hover:bg-[var(--color-primary-soft)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <Link
              href={data.donateHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-heading)]"
            >
              <span>{data.donateLabel}</span>
              <FiHeart className="h-4 w-4" />
            </Link>
            <Link
              href={data.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-white"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
