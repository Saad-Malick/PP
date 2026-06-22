import { PersonalInfo } from './types';

// ============================================================
// YOUR PERSONAL INFO
// Update this file with your real data.
// ============================================================

export const personalInfo: PersonalInfo = {
  name: "Saad",
  brandName: "SAM",
  title: "Creative Strategist & Copywriter",
  bioTagline: "I craft narratives that move markets.",
  bio: "Writer. Strategist. Builder. I turn brand chaos into scroll-stopping clarity — from hook-driven copy to full content systems. Specializing in gaming, anime, and creator-economy brands with Gen-Z precision and main-character energy.",
  photo: "/images/profile-placeholder.svg",       // ← Replace with your photo
  montageVideo: "/videos/montage-placeholder.mp4", // ← Replace with your video
  email: "saadmalick31@gmail.com",
  calendlyUrl: "https://calendly.com/saadmalick31",
  socials: [
    {
      platform: "Instagram",
      url: "https://www.instagram.com/becatchywithsaad/",
      icon: "instagram",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/saad-malick-43734b263/",
      icon: "linkedin",
    },
    {
      platform: "Email",
      url: "mailto:saadmalick31@gmail.com?subject=Project%20Inquiry",
      icon: "mail",
    },
  ],
  overallStats: [
    { id: "os1", value: "20+", label: "Projects Delivered" },
    { id: "os2", value: "3.2×", label: "Avg. Reach Increase" },
    { id: "os3", value: "100%", label: "Client Retention" },
    { id: "os4", value: "48h", label: "Avg. Turnaround" },
  ],
};
