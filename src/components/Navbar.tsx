'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { portfolios } from '@/data/portfolios';
import { personalInfo } from '@/data/personal';
import styles from './Navbar.module.css';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.brand} onClick={() => setIsOpen(false)}>
          {personalInfo.brandName}
          <span className={styles.dot}>.</span>
        </Link>

        {/* Desktop menu */}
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
              </Link>
            );
          })}
          <a
            href={personalInfo.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className={styles.drawer}>
          {portfolios.map((portfolio) => {
            const isActive = pathname === `/portfolio/${portfolio.slug}/`;
            return (
              <Link
                key={portfolio.slug}
                href={`/portfolio/${portfolio.slug}/`}
                className={`${styles.drawerLink} ${isActive ? styles.drawerActive : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {portfolio.title}
              </Link>
            );
          })}
          <a
            href={personalInfo.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: '100%', marginTop: '1rem' }}
            onClick={() => setIsOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </nav>
  );
}
