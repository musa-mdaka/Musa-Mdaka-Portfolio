export type ProjectCategory = 'software' | 'commercial' | 'prototype' | 'venture';

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  role: string;
  focus: string;
  stack: string[];
  status: string;
  year: string;
  liveUrl: string;
  repoUrl: string;
  imageUrl: string;
  logoUrl?: string;
  imageFit?: 'cover' | 'contain';
  featured: boolean;
  published: boolean;
  sortOrder: number;
  source?: 'bundled' | 'firestore';
}

export type InquiryType =
  | 'internship'
  | 'web-project'
  | 'consulting'
  | 'ignit3-partnership'
  | 'general';

export type InquiryStatus = 'new' | 'reviewed' | 'replied' | 'archived';

export interface ClientInquiry {
  id: string;
  senderUid: string;
  senderName: string;
  senderEmail: string;
  organization: string;
  inquiryType: InquiryType;
  message: string;
  status: InquiryStatus;
  adminNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  highlights: string[];
  featured?: boolean;
  url?: string;
  logoUrl?: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  items: string[];
}
