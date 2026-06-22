'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { PenTool, Target, LayoutGrid, ArrowRight } from 'lucide-react';
import { Portfolio } from '@/data/types';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import styles from './PortfolioCard.module.css';

interface PortfolioCardProps {
  portfolio: Portfolio;
}

export function PortfolioCard({ portfolio }: PortfolioCardProps) {
  const getIcon = (iconName: string, color: string) => {
    switch (iconName.toLowerCase()) {
      case 'pen-tool':
        return <PenTool size={32} style={{ color }} />;
      case 'target':
        return <Target size={32} style={{ color }} />;
      case 'layout-grid':
        return <LayoutGrid size={32} style={{ color }} />;
      default:
        return null;
    }
  };

  const previewStat = portfolio.stats[0];

  return (
    <Link href={`/portfolio/${portfolio.slug}/`} className={styles.cardLink}>
      <motion.div
        className={styles.card}
        style={{
          // We set CSS custom properties locally so hover styles in the module can read them
          // @ts-ignore
          '--card-accent': portfolio.accentColor,
          '--card-accent-glow': `${portfolio.accentColor}26`, // 15% opacity hex
        }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <div className={styles.top}>
          <div className={styles.iconContainer}>
            {getIcon(portfolio.icon, portfolio.accentColor)}
          </div>
          <h3 className={styles.title}>{portfolio.title}</h3>
          <p className={styles.tagline}>{portfolio.tagline}</p>
        </div>

        <div className={styles.body}>
          <p className={styles.description}>{portfolio.description}</p>
          {previewStat && (
            <div className={styles.statPreview}>
              <AnimatedCounter
                value={previewStat.value}
                label={previewStat.label}
                accentColor={portfolio.accentColor}
              />
            </div>
          )}
        </div>

        <div className={styles.footer} style={{ color: portfolio.accentColor }}>
          <span className={styles.exploreText}>Explore Portfolio</span>
          <ArrowRight size={16} className={styles.arrow} />
        </div>
      </motion.div>
    </Link>
  );
}
