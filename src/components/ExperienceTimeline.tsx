'use client';

import React from 'react';
import { Experience } from '@/data/types';
import { ScrollReveal } from '@/components/ScrollReveal';
import styles from './ExperienceTimeline.module.css';

interface ExperienceTimelineProps {
  experiences: Experience[];
  accentColor: string;
}

export function ExperienceTimeline({ experiences, accentColor }: ExperienceTimelineProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <ScrollReveal>
            <span className="section-tag" style={{ color: accentColor }}>
              {'// EXPERIENCE'}
            </span>
          <h2 className="section-header">The Journey</h2>
        </ScrollReveal>

        <div
          className={styles.timeline}
          style={{ '--tl-accent': accentColor } as React.CSSProperties}
        >
          <div className={styles.line} />

          <div className={styles.list}>
            {experiences.map((exp, idx) => (
              <ScrollReveal key={exp.id} delay={idx * 0.1}>
                <div className={styles.entry}>
                  <div className={styles.dotWrapper}>
                    <div className={styles.dot} />
                  </div>
                  <div className={styles.content}>
                    <div className={styles.header}>
                      <div>
                        <span className={styles.role}>{exp.role}</span>
                        <span className={styles.company} style={{ color: accentColor }}>
                          {exp.company}
                        </span>
                      </div>
                      <span className={styles.period}>{exp.period}</span>
                    </div>
                    <p className={styles.description}>{exp.description}</p>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className={styles.highlights}>
                        {exp.highlights.map((h, i) => (
                          <li key={i} className={styles.highlight}>
                            <span className={styles.bullet} style={{ background: accentColor }} />
                            <span className={styles.highlightText}>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
