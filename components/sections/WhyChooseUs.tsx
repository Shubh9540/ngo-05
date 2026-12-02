import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaUsers } from 'react-icons/fa';
import { LuShieldCheck } from 'react-icons/lu';
import { NgoApproachItem, NgoWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: NgoWhyChooseUsData;
}

function renderApproachIcon(icon: NgoApproachItem['icon']) {
  if (icon === 'people') {
    return <FaUsers className="h-7 w-7" />;
  }
  return <LuShieldCheck className="h-8 w-8" />;
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="approach"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-lg bg-[#fef3c7] px-4 py-1.5 text-sm font-bold text-[var(--color-heading)]">
              {data.eyebrow}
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

            <p className="mt-4 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              {data.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.items.map((item, idx) => {
                const isPrimary = item.variant === 'primary';
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className="rounded-2xl bg-[#fdf7e7] p-6 transition-shadow hover:shadow-md"
                  >
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full shadow-sm ${
                        isPrimary
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-[var(--color-accent)] text-white'
                      }`}
                    >
                      {renderApproachIcon(item.icon)}
                    </div>
                    <h3 className="font-display-title text-base font-bold text-[var(--color-heading)] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text)]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Overlapping Staggered Photos */}
          <div className="relative py-4 lg:col-span-6">
            <div className="grid grid-cols-2 items-center">
              <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96 lg:h-[400px] lg:-translate-y-6">
                <Image
                  src={data.leftImage}
                  alt={data.leftImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 -ml-4 h-72 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:-ml-6 sm:h-96 lg:h-[400px] lg:translate-y-8">
                <Image
                  src={data.rightImage}
                  alt={data.rightImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white shadow-lg">
              <FiArrowUpRight className="h-7 w-7" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
