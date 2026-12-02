import Image from 'next/image';
import { NgoHeroData } from '@/types/templates.types';

interface HeroProps {
  data: NgoHeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero-surface relative w-full overflow-hidden pb-16 pt-16 lg:pb-24 lg:pt-28"
    >
      {/* Top-Left Dotted Accent Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-56 w-56 opacity-25 sm:h-72 sm:w-72"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-accent) 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
          maskImage: 'radial-gradient(circle at top left, black 35%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(circle at top left, black 35%, transparent 75%)',
        }}
      />

      {/* Right-Side Subtle Heart Outline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 110"
        fill="none"
        className="pointer-events-none absolute right-[6%] top-12 hidden h-28 w-28 text-[var(--color-accent)] opacity-15 md:block lg:right-[10%] lg:top-16 lg:h-36 lg:w-36"
      >
        <path
          d="M60 98C60 98 14 68 14 36C14 19 27 8 42 8C51 8 57 13 60 19C63 13 69 8 78 8C93 8 106 19 106 36C106 68 60 98 60 98Z"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Right-Edge Dotted Accent Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-56 h-48 w-44 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-accent) 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
          maskImage: 'radial-gradient(circle at right, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(circle at right, black 30%, transparent 75%)',
        }}
      />

      {/* Soft Cream Flowing Wave Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-[330px] h-40 w-full sm:top-[370px] sm:h-52 lg:top-[410px] lg:h-60"
      >
        <path
          d="M0,96 C320,180 560,20 920,96 C1180,150 1340,80 1440,64 L1440,220 L0,220 Z"
          fill="#fdf4e3"
          opacity="0.7"
        />
        <path
          d="M0,140 C360,70 720,210 1080,120 C1260,75 1380,110 1440,128 L1440,220 L0,220 Z"
          fill="#ffffff"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <span className="mb-6 inline-block -rotate-6 rounded-md bg-[var(--color-accent)] px-5 py-1.5 text-sm font-extrabold tracking-wide text-[var(--color-primary-dark)] shadow-sm sm:text-base">
            {data.badgeText}
          </span>

          <h1 className="font-display-title text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-primary-dark)] sm:text-6xl lg:text-[78px] xl:text-[84px] lg:leading-[1.06]">
            <span className="block">{data.titleLine1}</span>
            <span className="block">
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>{' '}
              <span>{data.titleSuffix}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
            {data.description}
          </p>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 sm:mt-24 sm:gap-5 lg:mt-32 lg:grid-cols-4 lg:items-center lg:gap-6">
          {data.images.map((item, idx) => {
            const staggerClass =
              idx % 2 === 1 ? 'lg:-translate-y-4' : 'lg:translate-y-4';
            const heightClass =
              idx % 2 === 1 ? 'h-48 sm:h-64 lg:h-72' : 'h-44 sm:h-56 lg:h-64';

            return (
              <div
                key={`${item.id}-${idx}`}
                className={`relative overflow-hidden rounded-2xl bg-[var(--color-card)] shadow-md ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 ${staggerClass} ${heightClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  priority={idx < 2}
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
