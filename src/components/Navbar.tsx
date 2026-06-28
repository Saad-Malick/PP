'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolios } from '@/data/portfolios';
import { personalInfo } from '@/data/personal';
import styles from './Navbar.module.css';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeDrawer = () => setIsOpen(false);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.progressBar} style={{ transform: `scaleX(${scrollProgress})` }} />

      <div className={styles.container}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandText}>{personalInfo.brandName}</span>
          <span className={styles.dot}>.</span>
        </Link>

        <div className={styles.links}>
          {portfolios.map((portfolio) => {
            const isActive = pathname === `/portfolio/${portfolio.slug}/`;
            return (
              <Link
                key={portfolio.slug}
                href={`/portfolio/${portfolio.slug}/`}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
              >
                {portfolio.title}
                {isActive && <motion.div layoutId="nav-indicator" className={styles.indicator} />}
              </Link>
            );
          })}
          <a
            href={personalInfo.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.drawer}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {portfolios.map((portfolio) => {
              const isActive = pathname === `/portfolio/${portfolio.slug}/`;
              return (
                <Link
                  key={portfolio.slug}
                  href={`/portfolio/${portfolio.slug}/`}
                  className={`${styles.drawerLink} ${isActive ? styles.drawerActive : ''}`}
                  onClick={closeDrawer}
                >
                  {portfolio.title}
                </Link>
              );
            })}
            <a
              href={personalInfo.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.drawerCta}
              onClick={closeDrawer}
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
