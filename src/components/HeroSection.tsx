'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PersonalInfo } from '@/data/types';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  personalInfo: PersonalInfo;
}

const titles = ['Copywriter', 'Brand Strategist', 'Content Director'];

export function HeroSection({ personalInfo }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className={styles.hero}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className={styles.leftCol}>
          <motion.span className={styles.greeting} variants={itemVariants}>
            Hey, I&apos;m
          </motion.span>
          
          <motion.h1 className={styles.name} variants={itemVariants}>
            {personalInfo.name.toUpperCase()}
          </motion.h1>

          <motion.div className={styles.titleWrapper} variants={itemVariants}>
            <span className={styles.staticTitle}>Creative&nbsp;</span>
            <div className={styles.slidingTitleContainer}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className={styles.slidingTitle}
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p className={styles.bio} variants={itemVariants}>
            {personalInfo.bio}
          </motion.p>

          <motion.div className={styles.ctas} variants={itemVariants}>
            <a href="#portfolios" className="btn-primary">
              Explore My Work
            </a>
            <a
              href={personalInfo.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Book a Call
            </a>
          </motion.div>
        </div>

        <div className={styles.rightCol}>
          <motion.div
            className={styles.photoContainer}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <div className={styles.borderGradient}></div>
            <div className={styles.photoFrame}>
              <Image
                src={personalInfo.photo}
                alt={personalInfo.name}
                width={380}
                height={380}
                className={styles.photo}
                unoptimized
                priority
              />
            </div>
            
            <div className={styles.statusBadge}>
              <span className={styles.pulseDot}></span>
              Available for projects
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
