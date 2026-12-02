import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { LuHandHeart } from 'react-icons/lu';
import { NgoCtaBannerData } from '@/types/templates.types';

interface CtaBannerProps {
  data: NgoCtaBannerData;
}

export function CtaBanner({ data }: CtaBannerProps) {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half: Dark Teal */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[var(--color-primary)] px-6 py-12 text-center text-white lg:px-12 lg:py-16">
          {/* Bottom-Left Dotted Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-4 h-36 w-36 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.6) 2px, transparent 2px)',
              backgroundSize: '12px 12px',
              maskImage:
                'radial-gradient(circle at bottom left, black 30%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(circle at bottom left, black 30%, transparent 75%)',
            }}
          />

          {/* Headset + Chat Bubble Outline Icon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className="relative z-10 mb-5 h-24 w-24 text-white"
          >
            <path
              d="M14 33V30C14 20.059 22.059 12 32 12C41.941 12 50 20.059 50 30V33"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <rect
              x="10"
              y="30"
              width="7"
              height="13"
              rx="3.5"
              stroke="currentColor"
              strokeWidth="2.8"
            />
            <rect
              x="47"
              y="30"
              width="7"
              height="13"
              rx="3.5"
              stroke="currentColor"
              strokeWidth="2.8"
            />
            <path
              d="M50 43V46C50 49.314 47.314 52 44 52H34"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="32" cy="52" r="2.5" fill="currentColor" />
            <path
              d="M23 26C23 24.343 24.343 23 26 23H38C39.657 23 41 24.343 41 26V34C41 35.657 39.657 37 38 37H30L25 41V37H26C24.343 37 23 35.657 23 34V26Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="28.5" cy="30" r="1.4" fill="currentColor" />
            <circle cx="32" cy="30" r="1.4" fill="currentColor" />
            <circle cx="35.5" cy="30" r="1.4" fill="currentColor" />
          </svg>

          <p className="relative z-10 text-sm font-medium text-white/90 sm:text-base">
            {data.leftSubtitle}
          </p>
          <h2 className="font-display-title relative z-10 mt-2 text-3xl font-extrabold sm:text-4xl">
            <span>{data.leftTitlePrefix}</span>{' '}
            <span className="text-[var(--color-accent)]">
              {data.leftTitleAccent}
            </span>
          </h2>
          <Link
            href={data.leftCtaHref}
            className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-bold text-[var(--color-heading)] shadow-sm transition-all hover:brightness-95"
          >
            <span>{data.leftCtaLabel}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Right Half: Warm Gold */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[var(--color-accent)] px-6 py-12 text-center text-[var(--color-heading)] lg:px-12 lg:py-16">
          {/* Top-Right Dotted Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 opacity-50"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.75) 2px, transparent 2px)',
              backgroundSize: '12px 12px',
              maskImage:
                'radial-gradient(circle at top right, black 30%, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(circle at top right, black 30%, transparent 75%)',
            }}
          />

          <LuHandHeart className="relative z-10 mb-5 h-24 w-24 stroke-[1.6] text-[var(--color-primary-dark)]" />

          <p className="relative z-10 text-sm font-semibold text-[var(--color-primary-dark)]/85 sm:text-base">
            {data.rightSubtitle}
          </p>
          <h2 className="font-display-title relative z-10 mt-2 text-3xl font-extrabold text-[var(--color-primary-dark)] sm:text-4xl">
            <span>{data.rightTitlePrefix}</span>{' '}
            <span className="text-white">{data.rightTitleAccent}</span>
          </h2>
          <Link
            href={data.rightCtaHref}
            className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-7 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            <span>{data.rightCtaLabel}</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Center White Heart with Raised Hands Silhouette */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <svg
          aria-hidden="true"
          viewBox="0 0 110 100"
          className="h-28 w-28 drop-shadow-md"
        >
          <path
            d="M55 92C55 92 10 64 10 33C10 17 22 6 37 6C46 6 52 11 55 18C58 11 64 6 73 6C88 6 100 17 100 33C100 64 55 92 55 92Z"
            fill="#ffffff"
          />
          <g fill="var(--color-primary)">
            {/* Left raised hand */}
            <path d="M35 72V49C35 47 37 47 37 49V57H39V44C39 42 41 42 41 44V57H43V46C43 44 45 44 45 46V60L48 56C49 55 51 56 50 58L44 68V76L35 72Z" />
            {/* Center raised hand */}
            <path d="M51 86V61C51 59 53 59 53 61V68H55V56C55 54 57 54 57 56V68H59V58C59 56 61 56 61 58V70L64 66C65 65 67 66 66 68L60 78V88L51 86Z" />
            {/* Right raised hand */}
            <path d="M67 74V51C67 49 69 49 69 51V59H71V46C71 44 73 44 73 46V59H75V48C75 46 77 46 77 48V62L80 58C81 57 83 58 82 60L76 70V77L67 74Z" />
          </g>
        </svg>
      </div>
    </section>
  );
}
