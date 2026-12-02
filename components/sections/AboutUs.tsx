import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import { NgoAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: NgoAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Staggered Photos */}
          <div className="relative py-4 lg:col-span-6">
            <div className="grid grid-cols-2 items-center gap-4 sm:gap-5">
              <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96 lg:h-[400px] lg:-translate-y-6">
                <Image
                  src={data.leftImage}
                  alt={data.leftImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="relative h-72 overflow-hidden rounded-2xl shadow-md sm:h-96 lg:h-[400px] lg:translate-y-8">
                <Image
                  src={data.rightImage}
                  alt={data.rightImageAlt}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[var(--color-accent)] text-white shadow-lg ring-4 ring-white">
              <FiArrowUpRight className="h-7 w-7" />
            </div>
          </div>

          {/* Right Content & Seamless Split Video/Quote Card */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-lg bg-[#fef3c7] px-4 py-1.5 text-sm font-bold text-[var(--color-heading)]">
              {data.eyebrow}
            </span>

            <h2 className="font-display-title mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-heading)] sm:text-5xl lg:text-[52px] xl:text-[56px]">
              <span className="block">{data.titleLine1}</span>
              <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
              {data.description}
            </p>

            <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-2xl shadow-md sm:grid-cols-12">
              <div className="group relative min-h-[190px] overflow-hidden sm:col-span-6 sm:min-h-[210px]">
                <Image
                  src={data.storyImage}
                  alt={data.storyImageAlt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-center bg-[var(--color-primary)] p-6 text-white sm:col-span-6 sm:p-7">
                <FaQuoteLeft className="mb-3 h-7 w-7 text-[var(--color-accent)]" />
                <p className="text-sm font-medium leading-relaxed text-white/95 sm:text-[15px]">
                  {data.quoteText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
