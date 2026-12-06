export type LeadStatus = "new" | "contacted" | "quoted" | "won" | "lost";

export type ProjectCategory = "Restaurant" | "Catering" | "Music" | "Publishing" | "Home Services" | "Ministry" | "Professional Services";

export interface ProjectGalleryImage {
  url: string;
  alt: string;
  label: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail?: string;
}

export interface ProjectTestimonial {
  quote: string;
  name: string;
  role: string;
}

export interface ProjectItem {
  title: string;
  slug: string;
  clientName: string;
  /** Case-study H1 second line; keeps each case study heading specific. */
  headline?: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  servicesProvided: string[];
  featuredImageUrl: string;
  imageAlt: string;
  galleryImages?: ProjectGalleryImage[];
  city?: string;
  problem?: string;
  solution?: string;
  result?: string;
  metrics?: ProjectMetric[];
  measurementSource?: string;
  testimonial?: ProjectTestimonial;
  liveUrl?: string;
  quote?: string;
  updatedAt?: string;
}

export interface ServiceItem {
  title: string;
  slug: string;
  seoTitle?: string;
  heroTitle?: string;
  heroBadge?: string;
  shortDescription: string;
  description: string;
  seoDescription?: string;
  features: string[];
  deliverables: string[];
  idealFor: string[];
  process: string[];
  metaTags: string[];
  proofProjectSlugs?: string[];
  detailSections?: Array<{
    eyebrow: string;
    title: string;
    body: string;
    items?: string[];
  }>;
  faqItems?: Array<{
    question: string;
    answer: string;
  }>;
  relatedLinks?: Array<{
    label: string;
    href: string;
  }>;
  updatedAt?: string;
}

export interface LocationItem {
  title: string;
  slug: string;
  city: string;
  state: string;
  heroTitle: string;
  heroDescription: string;
  seoTitle: string;
  seoDescription: string;
  introTitle: string;
  introDescription: string;
  localAngle: string;
  whyTitle: string;
  whyDescription: string;
  trustHighlights: string[];
  whyPoints: string[];
  seoSections?: Array<{
    eyebrow: string;
    title: string;
    body: string;
    items: string[];
  }>;
  priorityServices: string[];
  faqItems: Array<{
    question: string;
    answer: string;
  }>;
  relatedProjectSlugs: string[];
  ctaLabel: string;
  updatedAt?: string;
}

export interface IndustryItem {
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  proofProjectSlugs: string[];
  sections: Array<{
    eyebrow: string;
    title: string;
    body: string;
    items: string[];
  }>;
  faqItems: Array<{
    question: string;
    answer: string;
  }>;
  updatedAt?: string;
}

export interface BlogPostItem {
  title: string;
  slug: string;
  href: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  targetKeywords: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}
