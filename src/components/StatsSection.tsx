'use client';

import React from 'react';
import { Stat } from '@/data/types';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { ScrollReveal } from '@/components/ScrollReveal';
import styles from './StatsSection.module.css';

interface StatsSectionProps {
  stats: Stat[];
  accentColor: string;
  sectionTitle?: string;
}

export function StatsSection({ stats, accentColor, sectionTitle = 'Numbers that speak.' }: StatsSectionProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <span className="section-tag" style={{ color: accentColor }}>
            {'// IMPACT'}
          </span>
          <h2 className="section-header">{sectionTitle}</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          {stats.map((stat, idx) => (
            <ScrollReveal key={stat.id} delay={idx * 0.08}>
              <div
                className={styles.card}
                style={{
                  '--card-accent': accentColor,
                  '--card-accent-bg': `${accentColor}08`,
                  '--card-accent-edge': `${accentColor}15`,
                } as React.CSSProperties}
              >
                <div className={styles.cardEdge} style={{ background: accentColor }} />
                <AnimatedCounter value={stat.value} label={stat.label} accentColor={accentColor} />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
