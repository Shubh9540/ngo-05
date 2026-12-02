import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { NgoTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as NgoTemplateData;
  const sections = data.categories.Ngo.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.NgoHero2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.NgoAboutUs2} />,
    Services: <Services data={sections.Services.variants.NgoServices2} />,
    WhyChooseUs: (
      <WhyChooseUs data={sections.WhyChooseUs.variants.NgoWhyChooseUs2} />
    ),
    CtaBanner: <CtaBanner data={sections.CtaBanner.variants.NgoCtaBanner2} />,
    Gallery: <Gallery data={sections.Gallery.variants.NgoGallery2} />,
    Testimonials: (
      <Testimonials data={sections.Testimonials.variants.NgoTestimonials2} />
    ),
    Faq: <Faq data={sections.Faq.variants.NgoFaq2} />,
    Contact: <Contact data={sections.Contact.variants.NgoContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
