export enum Mode {
  Offline = "Offline",
  Online = "Online",
  Both = "Both" // For display purposes if a course has both options
}

export interface PricingOption {
  mode: Mode;
  hours: number;
  days: number;
  priceStudent: number;
  priceGrad: number;
}

export interface Course {
  id: string;
  title: string;
  iconName: string; // Mapping string to Lucide icon
  category: string;
  syllabus: string[];
  options: PricingOption[]; // Array to handle courses with both online and offline variants
  maxTrainees: number;
  posterUrl: string; // URL for the course poster image
  keywords?: string[]; // Keywords for search (e.g. Arabic terms)
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  telegram: string;
}