'use client';

import React from 'react';
import { personalInfo } from '@/data/personal';
import { Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

export function Footer() {
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'instagram': return <Instagram size={18} />;
      case 'linkedin': return <Linkedin size={18} />;
      case 'mail': return <Mail size={18} />;
      default: return null;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <div className={styles.brand}>
              {personalInfo.brandName}<span className={styles.dot}>.</span>
            </div>
            <p className={styles.tagline}>
              Writing copy that makes people stop scrolling & start feeling.
            </p>
            <div className={styles.socials}>
              {personalInfo.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={social.platform}
                >
                  {getIcon(social.icon)}
                  <span>{social.platform}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.ctaCol}>
            <h4 className={styles.heading}>Work Together</h4>
            <p className={styles.ctaText}>
              Let&apos;s talk about your next project or campaign.
            </p>
            <a
              href={personalInfo.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book a Discovery Call
            </a>
          </div>

          <div className={styles.scrollCol}>
            <button
              onClick={scrollToTop}
              className={styles.scrollTop}
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
