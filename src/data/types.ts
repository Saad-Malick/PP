// ============================================================
// PORTFOLIO DATA TYPES
// Adding a new portfolio? Just follow these interfaces.
// ============================================================

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Stat {
  id: string;
  value: string;       // e.g., "3.2×", "150+", "84%"
  label: string;       // e.g., "Average reach increase"
  icon?: string;       // Lucide icon name (optional)
}

export interface Project {
  id: string;
  title: string;
  category: string;    // e.g., "RPG · Open World", "Brand Audit"
  description: string;
  impact: string;      // Result statement
  link?: string;       // Optional external link
  image?: string;      // Optional project thumbnail path
}

export interface Portfolio {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;        // Lucide icon name
  accentColor: string; // Unique accent per portfolio
  experiences: Experience[];
  stats: Stat[];
  projects: Project[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;        // Lucide icon name
}

export interface PersonalInfo {
  name: string;
  brandName: string;
  title: string;
  bio: string;
  bioTagline: string;
  photo: string;
  montageVideo: string;
  email: string;
  calendlyUrl: string;
  socials: SocialLink[];
  overallStats: Stat[];
}
