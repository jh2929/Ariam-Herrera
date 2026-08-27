export interface NavMenuItem {
  title: string;
  href: string;
  isButton?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  tags: string[];
  features: string[];
  level: string;
  isPopular?: boolean;
}

export interface ExperienceItem {
  year: string;
  role: string;
  place: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  quote: string;
  outcome: string;
  programTaken: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface WhyChooseMeItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface ProcessItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  keyDeliverable: string;
  iconName: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  profession: string;
  experienceYears: number;
  description: string;
  url: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  socials: SocialLink[];
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  currentLevel: string;
  goal: string;
  preferredModality: 'online' | 'in-person' | 'flexible';
  message?: string;
}
