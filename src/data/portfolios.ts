import { Portfolio } from './types';

// ============================================================
// PORTFOLIOS
// To add a new portfolio, just add a new object to this array.
// The dynamic route [slug] will auto-generate the page.
// ============================================================

export const portfolios: Portfolio[] = [
  // ─────────────────────────────────────────────
  // 1. COPYWRITING
  // ─────────────────────────────────────────────
  {
    slug: "copywriting",
    title: "Copywriting",
    tagline: "Words that stop the scroll and start the sale.",
    description:
      "Hook-driven copy for gaming & anime brands. From ad scripts to social captions — every word is engineered for attention, emotion, and action.",
    icon: "pen-tool",
    accentColor: "#a78bfa", // Violet
    experiences: [
      {
        id: "cw-exp-1",
        role: "Freelance Copywriter & Hook Specialist",
        company: "Hookzsmith (Self-founded)",
        period: "2024 – Present",
        description:
          "Founded Hookzsmith — a one-person copy studio for gaming and anime brands. Write scroll-stopping hooks, ad scripts, and brand voice systems for content creators and indie game studios.",
        highlights: [
          "Delivered 3 free hooks per inquiry to build trust-first pipeline",
          "Developed spec copy for fictional game brands (Elden Rift, Fracture Pull, Ghostline)",
          "Built a public-facing brand site that demonstrates the product through the product itself",
        ],
      },
      {
        id: "cw-exp-2",
        role: "Content Writer — LinkedIn & Social",
        company: "Freelance",
        period: "2024 – Present",
        description:
          "Write psychology-driven LinkedIn posts and social content for personal brands in the creator economy. Focus on hooks, storytelling frameworks, and engagement mechanics.",
        highlights: [
          "Applied persuasion psychology to short-form content",
          "Built content systems for consistent output",
          "Cross-platform adaptation (IG, TikTok, X, LinkedIn)",
        ],
      },
    ],
    stats: [
      { id: "cw-s1", value: "50+", label: "Hooks Written" },
      { id: "cw-s2", value: "3.2×", label: "Avg. Reach Increase" },
      { id: "cw-s3", value: "+84%", label: "Save Rate Improvement" },
      { id: "cw-s4", value: "48h", label: "Turnaround Time" },
    ],
    projects: [
      {
        id: "cw-p1",
        title: "Elden Rift — Spec Hook Series",
        category: "RPG · Open World",
        description:
          "Wrote a 3-hook series for a fictional open-world RPG, demonstrating pattern-interrupt copy for the gaming genre.",
        impact:
          "Showcased on Hookzsmith site as proof-of-craft. Zero-pitch sales tool.",
      },
      {
        id: "cw-p2",
        title: "Gaming Creator — Hook Rewrite Case Study",
        category: "Instagram Reels · FPS Niche",
        description:
          "Rewrote opening 3 seconds of 5 reels for a mid-size gaming creator (12K followers). Used pattern-interrupt hooks and genre-native language.",
        impact: "3.2× reach increase, +84% save rate over 21-day window.",
      },
      {
        id: "cw-p3",
        title: "Fracture Pull — Gacha Copy System",
        category: "Gacha · Anime",
        description:
          "Created a hook system for a fictional gacha game targeting the anime community — emotional triggers, FOMO mechanics, and community language.",
        impact: "Demonstrated cross-genre versatility in gaming copy.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 2. BRAND STRATEGY
  // ─────────────────────────────────────────────
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    tagline: "Positioning that makes your brand unforgettable.",
    description:
      "From brand voice architecture to content systems — I build the strategic foundation that makes every piece of content hit harder. Psychology-first, results-driven.",
    icon: "target",
    accentColor: "#f59e0b", // Amber
    experiences: [
      {
        id: "bs-exp-1",
        role: "Brand Strategist — Gaming & Anime Niches",
        company: "Freelance",
        period: "2024 – Present",
        description:
          "Develop brand positioning, voice guidelines, and content strategies for creators and indie studios in the gaming and anime space.",
        highlights: [
          "Psychology of Persuasion applied to brand positioning",
          "Content system design for consistent brand voice",
          "Niche audience analysis (gaming, anime, Gen-Z)",
        ],
      },
      {
        id: "bs-exp-2",
        role: "Mass Communication & Psychology Background",
        company: "National PG College, University of Lucknow",
        period: "2025",
        description:
          "Academic foundation in mass communication and psychology — the science behind why messaging works and how audiences make decisions.",
        highlights: [
          "Consumer psychology and persuasion frameworks",
          "Media theory and communication models",
          "Audience segmentation and behavior analysis",
        ],
      },
    ],
    stats: [
      { id: "bs-s1", value: "10+", label: "Brands Positioned" },
      { id: "bs-s2", value: "100%", label: "Client Retention" },
      { id: "bs-s3", value: "3", label: "Markets Served (IN, EU, SEA)" },
      { id: "bs-s4", value: "∞", label: "Frameworks Built" },
    ],
    projects: [
      {
        id: "bs-p1",
        title: "Hookzsmith — Self-Brand Build",
        category: "Brand Architecture",
        description:
          "Built Hookzsmith from zero — brand name, visual identity, site, offer ladder, and go-to-market strategy. Proof that I practice what I preach.",
        impact:
          "Functional brand with site, offer tiers, and inbound pipeline.",
      },
      {
        id: "bs-p2",
        title: "EU Gaming Market Positioning",
        category: "Market Research · Strategy",
        description:
          "Researched and mapped gaming copy positioning for Germany (PC/Hardcore), France (Anime/Visual), and Scandinavia (Esports/Competitive).",
        impact:
          "Timezone-aware, async-friendly positioning for cross-border clients.",
      },
      {
        id: "bs-p3",
        title: "Content Creator Voice System",
        category: "Brand Voice · Content System",
        description:
          "Designed a repeatable content system for gaming creators: hook templates, caption frameworks, and tone-of-voice guidelines.",
        impact:
          "Enabled consistent output without constant creative decisions.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 3. CONTENT DIRECTION
  // ─────────────────────────────────────────────
  {
    slug: "content-direction",
    title: "Content Direction",
    tagline: "Strategy meets execution. Systems that scale.",
    description:
      "I don't just create content — I architect the systems behind it. From AI-assisted copy workflows to full content calendars, I think at the systems level so your brand can scale without losing its voice.",
    icon: "layout-grid",
    accentColor: "#34d399", // Emerald
    experiences: [
      {
        id: "cd-exp-1",
        role: "Content Director & AI Copy Consultant",
        company: "Freelance",
        period: "2024 – Present",
        description:
          "Design content strategies and AI-assisted workflows for brands that want to scale their content without losing authenticity. Combine creative direction with AI tools for 10× output.",
        highlights: [
          "AI-assisted copy generation and quality control",
          "Content calendar and pipeline design",
          "Cross-platform content adaptation strategies",
        ],
      },
      {
        id: "cd-exp-2",
        role: "Founder — ARIA (AI Coaching SaaS)",
        company: "ARIA · In Development",
        period: "2025 – Present",
        description:
          "Building ARIA — a WhatsApp-first AI coaching SaaS with a working React prototype. Demonstrates systems thinking, product strategy, and technical execution.",
        highlights: [
          "Working React prototype in development",
          "WhatsApp-first conversational UX design",
          "Product strategy from ideation to MVP",
        ],
      },
    ],
    stats: [
      { id: "cd-s1", value: "1", label: "SaaS in Development (ARIA)" },
      { id: "cd-s2", value: "10×", label: "Content Output with AI" },
      { id: "cd-s3", value: "3+", label: "Platforms Managed" },
      { id: "cd-s4", value: "∞", label: "Scalability Mindset" },
    ],
    projects: [
      {
        id: "cd-p1",
        title: "ARIA — WhatsApp-First AI Coaching SaaS",
        category: "Product · SaaS · React",
        description:
          "Designing and building a conversational AI coaching product delivered through WhatsApp. Full-stack product thinking from UX to architecture.",
        impact: "Working prototype. Demonstrates builder mindset.",
      },
      {
        id: "cd-p2",
        title: "AI-Assisted Copy Workflow",
        category: "AI Tools · Content Systems",
        description:
          "Built a workflow combining AI tools with human editing to produce high-quality copy at scale. Quality control at every stage.",
        impact:
          "10× content output while maintaining brand voice consistency.",
      },
      {
        id: "cd-p3",
        title: "Multi-Platform Content Strategy",
        category: "Content Direction · Adaptation",
        description:
          "Designed content adaptation frameworks for cross-platform publishing — same message, different format, each optimized for its platform.",
        impact:
          "Consistent brand presence across IG, TikTok, X, and LinkedIn.",
      },
    ],
  },
];
