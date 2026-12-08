export interface RecentNewsItem {
  id: string;
  headline: string;
  sourceLabel: string;
  date: string;
  href: string;
}

export interface FeaturedNewsItem {
  id: string;
  category: string;
  headline: string;
  description: string;
  date: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface SecondaryNewsItem {
  id: string;
  headline: string;
  date: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface PromoBannerConfig {
  organizationName: string;
  registrationLabel: string;
  lineOne: string;
  lineTwo: string;
  lineThree: string;
  logoSrc: string;
  logoAlt: string;
  visualSrc: string;
  visualAlt: string;
  href: string;
}
