import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { portfolios } from '@/data/portfolios';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { StatsSection } from '@/components/StatsSection';
import { WorkShowcase } from '@/components/WorkShowcase';
import { ScrollReveal } from '@/components/ScrollReveal';
import { ArrowLeft } from 'lucide-react';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolios.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = portfolios.find((p) => p.slug === slug);

  if (!portfolio) {
    return { title: 'Portfolio Not Found' };
  }

  return {
    title: `${portfolio.title} Portfolio | Saad`,
    description: portfolio.description,
  };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { slug } = await params;
  const portfolio = portfolios.find((p) => p.slug === slug);

  if (!portfolio) {
    notFound();
  }

  const otherPortfolios = portfolios.filter((p) => p.slug !== slug);

  return (
    <div className={styles.page}>
      <section
        className={styles.hero}
        style={{
          '--hero-accent': portfolio.accentColor,
          '--hero-accent-bg': `${portfolio.accentColor}08`,
        } as React.CSSProperties}
      >
        <div className="container">
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={15} />
            Back to Home
          </Link>

          <ScrollReveal>
            <h1 className={styles.title}>{portfolio.title}</h1>
            <p className={styles.tagline} style={{ color: portfolio.accentColor }}>
              {portfolio.tagline}
            </p>
            <p className={styles.description}>{portfolio.description}</p>
          </ScrollReveal>
        </div>
      </section>

      <ExperienceTimeline experiences={portfolio.experiences} accentColor={portfolio.accentColor} />

      <StatsSection stats={portfolio.stats} accentColor={portfolio.accentColor} sectionTitle="By the Numbers" />

      <WorkShowcase projects={portfolio.projects} accentColor={portfolio.accentColor} />

      <section className={styles.exploreMore}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.exploreHeading}>Explore Other Domains</h2>
          </ScrollReveal>

          <div className={styles.otherGrid}>
            {otherPortfolios.map((other, idx) => (
              <ScrollReveal key={other.slug} delay={idx * 0.1}>
                <Link
                  href={`/portfolio/${other.slug}/`}
                  className={styles.otherCard}
                  style={{
                    '--card-accent': other.accentColor,
                    '--card-accent-glow': `${other.accentColor}12`,
                  } as React.CSSProperties}
                >
                  <h3 className={styles.otherTitle}>{other.title}</h3>
                  <p className={styles.otherTagline}>{other.tagline}</p>
                  <span className={styles.otherLink} style={{ color: other.accentColor }}>
                    Explore Portfolio &rarr;
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
