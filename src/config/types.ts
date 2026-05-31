export type ServiceIcon = 'renovation' | 'plumbing' | 'electrical' | 'drywall';

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  founded: number;
  employees: number;
  projectsCompleted: number;
  rating: number;
  reviewCount: number;
  url: string;
  email: string;
  phone: string;
  address: { street: string; city: string; zip: string; country: string; countryCode: string };
  geo: { lat: number; lng: number };
  hours: { days: string; open: string; close: string; schema: string };
  ogImage: string;
  twitterHandle: string;
  locale: string;
  priceRange: string;
  nav: Array<{ label: string; href: string }>;
  hero: {
    headline: string;
    highlightedLineIndex?: number;
    subline: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    currentProject: { label: string; progress: number };
    projectsCompletedLabel: string;
    facts: Array<{ value: string; label: string }>;
  };
  testimonialsSection: { headline: string };
  services: Array<{ icon: ServiceIcon; title: string; description: string }>;
  testimonials: Array<{ quote: string; author: string; location: string }>;
  contactSection: {
    form: {
      namePlaceholder: string;
      emailPlaceholder: string;
      phonePlaceholder: string;
      messagePlaceholder: string;
      sendingLabel: string;
      successMessage: string;
      errorMessage: string;
    };
    email: {
      subjectPrefix: string;
      nameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      phoneFallback: string;
      missingFieldsError: string;
      smtpConfigError: string;
    };
  };
  about: { body: string; stats: Array<{ value: string; label: string }> };
  legalPages: { impressumHtml: string; datenschutzHtml: string };
  footer: { badge: string; legal: string; links: Array<{ label: string; href: string }> };
  ui: {
    primaryNavLabel: string;
    footerNavLabel: string;
    mobileMenuLabel: string;
    scrollLabel: string;
  };
}
