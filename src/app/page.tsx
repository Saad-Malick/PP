import React from 'react';
import { personalInfo } from '@/data/personal';
import { portfolios } from '@/data/portfolios';
import { HeroSection } from '@/components/HeroSection';
import { VideoSection } from '@/components/VideoSection';
import { PortfolioCard } from '@/components/PortfolioCard';
import { StatsSection } from '@/components/StatsSection';
import { ScrollReveal } from '@/components/ScrollReveal';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <HeroSection personalInfo={personalInfo} />
      
      <VideoSection videoSrc={personalInfo.montageVideo} />

      <section id="portfolios" className={styles.portfoliosSection}>
        <div className="container">
          <ScrollReveal>
            <span className="section-tag">// PORTFOLIOS</span>
            <h2 className="section-header">What I Do</h2>
            <p className="section-subheader">
              Strategic execution across writing, positioning, and content direction. Choose a domain to explore.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className={styles.bentoGrid}>
              {portfolios.map((portfolio) => (
                <PortfolioCard portfolio={portfolio} key={portfolio.slug} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <StatsSection
        stats={personalInfo.overallStats}
        accentColor="#a78bfa"
        sectionTitle="Overall Impact"
      />
    </div>
  );
}
