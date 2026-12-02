export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  ctaLabel: string;
  ctaHref: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  followUsLabel: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface NgoHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  donateLabel: string;
  donateHref: string;
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroGalleryImage {
  id: string;
  image: string;
  imageAlt: string;
}

export interface NgoHeroData {
  badgeText: string;
  titleLine1: string;
  titleAccent: string;
  titleSuffix: string;
  description: string;
  images: HeroGalleryImage[];
}

export interface NgoAboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  leftImage: string;
  leftImageAlt: string;
  rightImage: string;
  rightImageAlt: string;
  storyImage: string;
  storyImageAlt: string;
  quoteText: string;
}

export interface NgoCauseItem {
  id: string;
  icon: 'community' | 'education' | 'healthcare' | 'environment';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface NgoServicesData {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleAccent: string;
  items: NgoCauseItem[];
}

export interface NgoApproachItem {
  id: string;
  icon: 'people' | 'transparent';
  variant: 'primary' | 'accent';
  title: string;
  description: string;
}

export interface NgoWhyChooseUsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleAccent: string;
  description: string;
  leftImage: string;
  leftImageAlt: string;
  rightImage: string;
  rightImageAlt: string;
  items: NgoApproachItem[];
}

export interface NgoCtaBannerData {
  leftSubtitle: string;
  leftTitlePrefix: string;
  leftTitleAccent: string;
  leftCtaLabel: string;
  leftCtaHref: string;
  rightSubtitle: string;
  rightTitlePrefix: string;
  rightTitleAccent: string;
  rightCtaLabel: string;
  rightCtaHref: string;
}

export interface NgoGalleryItem {
  id: string;
  image: string;
  imageAlt: string;
  span: 'tall' | 'wide' | 'square' | 'feature';
}

export interface NgoGalleryData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  items: NgoGalleryItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
}

export interface NgoTestimonialsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleAccent: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NgoFaqData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  cardBadge: string;
  cardEmailLabel: string;
  cardEmail: string;
  cardTitlePrefix: string;
  cardTitleAccent: string;
  cardTitleSuffix: string;
  cardDescription: string;
  items: FaqItem[];
}

export interface NgoContactData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  addressLabel: string;
  address: string;
  followUsLabel: string;
  socialLinks: SocialLinkItem[];
  formTitle: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailFieldLabel: string;
  emailPlaceholder: string;
  phoneFieldLabel: string;
  phonePlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
}

export interface ThemeData {
  fontFamily: string;
  displayFontFamily: string;
}

export interface CommonData {
  theme: ThemeData;
  Footer: FooterData;
}

export interface NgoSections {
  Header: {
    variants: {
      NgoHeader2: NgoHeaderData;
    };
  };
  Hero: {
    variants: {
      NgoHero2: NgoHeroData;
    };
  };
  AboutUs: {
    variants: {
      NgoAboutUs2: NgoAboutUsData;
    };
  };
  Services: {
    variants: {
      NgoServices2: NgoServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      NgoWhyChooseUs2: NgoWhyChooseUsData;
    };
  };
  CtaBanner: {
    variants: {
      NgoCtaBanner2: NgoCtaBannerData;
    };
  };
  Gallery: {
    variants: {
      NgoGallery2: NgoGalleryData;
    };
  };
  Testimonials: {
    variants: {
      NgoTestimonials2: NgoTestimonialsData;
    };
  };
  Faq: {
    variants: {
      NgoFaq2: NgoFaqData;
    };
  };
  Contact: {
    variants: {
      NgoContact2: NgoContactData;
    };
  };
}

export interface HomePageComponentRef {
  key: keyof NgoSections;
  component: string;
}

export interface NgoTemplateData {
  common: CommonData;
  categories: {
    Ngo: {
      sections: NgoSections;
    };
  };
  pages: {
    home: {
      components: HomePageComponentRef[];
    };
  };
}
