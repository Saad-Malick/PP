'use client';

import React from 'react';
import { Project } from '@/data/types';
import { ScrollReveal } from '@/components/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';
import styles from './WorkShowcase.module.css';

interface WorkShowcaseProps {
  projects: Project[];
  accentColor: string;
}

export function WorkShowcase({ projects, accentColor }: WorkShowcaseProps) {
  return (
    <section className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <span className="section-tag" style={{ color: accentColor }}>
            {'// WORK'}
          </span>
          <h2 className="section-header">Selected Projects</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.08}>
              <div
                className={styles.card}
                style={{
                  '--card-accent': accentColor,
                  '--card-accent-bg': `${accentColor}08`,
                  '--card-accent-glow': `${accentColor}12`,
                } as React.CSSProperties}
              >
                <div className={styles.cardGlow} style={{ background: accentColor }} />

                <div className={styles.cardHeader}>
                  <span
                    className={styles.category}
                    style={{ color: accentColor, borderColor: `${accentColor}30` }}
                  >
                    {project.category}
                  </span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkIcon}
                      aria-label="View live project"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                {project.impact && (
                  <div className={styles.impactBar}>
                    <span className={styles.impactLabel} style={{ color: accentColor }}>
                      Impact:
                    </span>
                    <p className={styles.impactText}>{project.impact}</p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
