'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import {
  FiArrowRight,
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa';
import { NgoContactData, SocialLinkItem } from '@/types/templates.types';

interface ContactProps {
  data: NgoContactData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="h-3.5 w-3.5" />;
    case 'instagram':
      return <FaInstagram className="h-3.5 w-3.5" />;
    case 'youtube':
      return <FaYoutube className="h-3.5 w-3.5" />;
    case 'linkedin':
      return <FaLinkedinIn className="h-3.5 w-3.5" />;
  }
}

export function Contact({ data }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Info Column */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] shadow-sm ring-1 ring-[var(--color-accent)]/30">
              <FiMail className="h-3.5 w-3.5" />
              <span>{data.eyebrow}</span>
            </span>

            <h2 className="font-display-title mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[52px] xl:text-[56px]">
              <span>{data.titlePrefix}</span>{' '}
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>

            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              {data.description}
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="relative h-64 overflow-hidden rounded-2xl shadow-md sm:col-span-5 sm:h-72">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-7">
                <a
                  href={data.phoneHref}
                  className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-[var(--color-border)] transition-shadow hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    <FiPhone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-muted)]">
                      {data.phoneLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--color-heading)]">
                      {data.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={data.emailHref}
                  className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-[var(--color-border)] transition-shadow hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-muted)]">
                      {data.emailLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--color-heading)]">
                      {data.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-[var(--color-border)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    <FiMapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-muted)]">
                      {data.addressLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[var(--color-heading)]">
                      {data.address}
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--color-heading)]">
                    {data.followUsLabel}
                  </p>
                  <div className="flex items-center gap-2.5">
                    {data.socialLinks.map((social, idx) => (
                      <a
                        key={`${social.id}-${idx}`}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white shadow-sm transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-heading)]"
                      >
                        {renderSocialIcon(social.platform)}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-lg sm:p-8">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
                  <FiSend className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>{data.formTitle}</span>
                </span>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center rounded-xl bg-[var(--color-primary-soft)] px-6 py-12 text-center">
                  <FiCheckCircle className="h-12 w-12 text-[var(--color-primary)]" />
                  <h3 className="font-display-title mt-4 text-xl font-bold text-[var(--color-heading)]">
                    {data.successTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[var(--color-text)]">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    <span>{data.submitLabel}</span>
                    <FiArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[var(--color-heading)]">
                      {data.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={data.fullNamePlaceholder}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[var(--color-heading)]">
                        {data.emailFieldLabel}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={data.emailPlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[var(--color-heading)]">
                        {data.phoneFieldLabel}
                      </label>
                      <input
                        type="tel"
                        placeholder={data.phonePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[var(--color-heading)]">
                      {data.subjectLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={data.subjectPlaceholder}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[var(--color-heading)]">
                      {data.messageLabel}
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder={data.messagePlaceholder}
                      className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]/50 px-3.5 py-2.5 text-sm text-[var(--color-heading)] outline-none transition-colors focus:border-[var(--color-primary)] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[var(--color-heading)] shadow-sm transition-all hover:brightness-95"
                  >
                    <span>{data.submitLabel}</span>
                    <FiArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
