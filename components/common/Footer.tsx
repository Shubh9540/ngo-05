import Image from 'next/image';
import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa';
import { LuHeartHandshake } from 'react-icons/lu';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function renderFooterSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="h-4 w-4" />;
    case 'instagram':
      return <FaInstagram className="h-4 w-4" />;
    case 'youtube':
      return <FaYoutube className="h-4 w-4" />;
    case 'linkedin':
      return <FaLinkedinIn className="h-4 w-4" />;
  }
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full overflow-hidden bg-[var(--color-primary-dark)] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Col 1: Large Brand Logo & Donate Now Pill */}
          <div className="flex flex-col items-start lg:col-span-4 lg:border-r lg:border-white/20 lg:pr-10">
            <div className="flex flex-col items-center">
              <Link href="/#hero" className="inline-block">
                <Image
                  src={data.logo}
                  alt={data.logoAlt}
                  width={360}
                  height={120}
                  unoptimized
                  className="h-24 w-auto object-contain sm:h-28 lg:h-32"
                />
              </Link>

              <Link
                href={data.ctaHref}
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-10 py-3.5 text-lg font-extrabold text-[var(--color-heading)] shadow-md transition-all hover:brightness-95"
              >
                <span>{data.ctaLabel}</span>
                <LuHeartHandshake className="h-6 w-6 text-[var(--color-primary-dark)]" />
              </Link>
            </div>
          </div>

          {/* Col 2: Quick Links with Gold Chevrons */}
          <div className="lg:col-span-3 lg:border-r lg:border-white/20 lg:px-10">
            <h3 className="font-display-title text-lg font-extrabold text-white">
              {data.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {data.quickLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/85 transition-colors hover:text-[var(--color-accent)]"
                  >
                    <FiChevronRight className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Support Contact & Follow On */}
          <div className="lg:col-span-5 lg:pl-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-white/75 sm:text-sm">
                  {data.phoneLabel}
                </p>
                <a
                  href={data.phoneHref}
                  className="mt-1.5 inline-block text-base font-bold text-white transition-colors hover:text-[var(--color-accent)] sm:text-lg"
                >
                  {data.phone}
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-white/75 sm:text-sm">
                  {data.emailLabel}
                </p>
                <a
                  href={data.emailHref}
                  className="mt-1.5 inline-block text-base font-bold text-white transition-colors hover:text-[var(--color-accent)] sm:text-lg"
                >
                  {data.email}
                </a>
              </div>
            </div>

            <div className="mt-10">
              <p className="font-display-title text-base font-extrabold text-white">
                {data.followUsLabel}
              </p>
              <div className="mt-3.5 flex items-center gap-3">
                {data.socialLinks.map((social, idx) => (
                  <a
                    key={`footer-${social.id}-${idx}`}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)]"
                  >
                    {renderFooterSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gold Copyright Bar */}
      <div className="w-full bg-[var(--color-accent)] px-4 py-3.5 text-center text-xs font-semibold text-[var(--color-heading)] sm:text-sm">
        <p>
          {data.copyrightPrefix}{' '}
          <strong className="font-extrabold">{data.copyrightBrand}</strong>{' '}
          {data.copyrightSuffix} {data.poweredByPrefix}{' '}
          <a
            href={data.poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold underline underline-offset-2 hover:opacity-80"
          >
            {data.poweredByLabel}
          </a>
        </p>
      </div>
    </footer>
  );
}
