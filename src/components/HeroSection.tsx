'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PersonalInfo } from '@/data/types';
import { ArrowDown } from 'lucide-react';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  personalInfo: PersonalInfo;
}

const titles = ['Copywriter', 'Brand Strategist', 'Content Director'];

export function HeroSection({ personalInfo }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const ease = [0.16, 1, 0.3, 1] as const;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease },
    },
  };

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.gridBg} />
      <div
        className={styles.gradientOrb}
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(167, 139, 250, 0.08), transparent 60%)`,
        }}
      />

      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className={styles.leftCol}>
          <motion.div variants={itemVariants} className={styles.greetingWrapper}>
            <span className={styles.greetingDot} />
            <span className={styles.greeting}>Hey, I&apos;m</span>
          </motion.div>

          <motion.h1 className={styles.name} variants={itemVariants}>
            {personalInfo.name.toUpperCase()}
          </motion.h1>

          <motion.div className={styles.titleWrapper} variants={itemVariants}>
            <span className={styles.staticTitle}>Creative&nbsp;</span>
            <div className={styles.slidingContainer}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIndex}
                  initial={{ y: 24, opacity: 0, filter: 'blur(4px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -24, opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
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
            className={styles.photoWrapper}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className={styles.gradientBorder}>
              <div className={styles.photoFrame}>
                <Image
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  width={400}
                  height={400}
                  className={styles.photo}
                  unoptimized
                  priority
                />
              </div>
            </div>
            <motion.div
              className={styles.statusBadge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
            >
              <span className={styles.pulseDot} />
              Available for projects
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
}
