'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { PenTool, Target, LayoutGrid, ArrowRight } from 'lucide-react';
import { Portfolio } from '@/data/types';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import styles from './PortfolioCard.module.css';

interface PortfolioCardProps {
  portfolio: Portfolio;
}

export function PortfolioCard({ portfolio }: PortfolioCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(x, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const posX = (e.clientX - centerX) / rect.width;
    const posY = (e.clientY - centerY) / rect.height;
    x.set(posX * 8);
    y.set(-posY * 8);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getIcon = (iconName: string, color: string) => {
    switch (iconName.toLowerCase()) {
      case 'pen-tool': return <PenTool size={28} style={{ color }} />;
      case 'target': return <Target size={28} style={{ color }} />;
      case 'layout-grid': return <LayoutGrid size={28} style={{ color }} />;
      default: return null;
    }
  };

  const previewStat = portfolio.stats[0];

  return (
    <Link href={`/portfolio/${portfolio.slug}/`} className={styles.cardLink}>
      <motion.div
        ref={cardRef}
        className={styles.card}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 800,
          '--card-accent': portfolio.accentColor,
          '--card-accent-glow': `${portfolio.accentColor}15`,
        } as React.CSSProperties}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.gradientOverlay} />

        <div className={styles.top}>
          <div className={styles.iconContainer}>
            {getIcon(portfolio.icon, portfolio.accentColor)}
          </div>
          <div>
            <h3 className={styles.title}>{portfolio.title}</h3>
            <p className={styles.tagline}>{portfolio.tagline}</p>
          </div>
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

        <div className={styles.footer}>
          <span className={styles.exploreText} style={{ color: portfolio.accentColor }}>
            Explore Portfolio
          </span>
          <ArrowRight size={14} className={styles.arrow} style={{ color: portfolio.accentColor }} />
        </div>
      </motion.div>
    </Link>
  );
}
