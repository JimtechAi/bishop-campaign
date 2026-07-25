export interface Pillar {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  keyActionPoints: string[];
  expectedImpact: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  membershipYears: string;
  quote: string;
  avatarUrl?: string;
  verifiedMember: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'club_events' | 'fellowship' | 'community' | 'campaign';
  categoryLabel: string;
  imageUrl: string;
  date: string;
  description: string;
}

export interface Milestone {
  year?: string;
  title: string;
  category: string;
  description: string;
  impact: string;
}

export interface PledgeData {
  fullName: string;
  membershipNumber: string;
  email: string;
  phone: string;
  section: string;
  endorsementNote?: string;
  volunteerInterest: boolean;
  timestamp?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'election' | 'vision' | 'membership';
}
