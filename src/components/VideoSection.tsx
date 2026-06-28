'use client';

import React, { useState } from 'react';
import { VolumeX, Volume2, Film } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import styles from './VideoSection.module.css';

interface VideoSectionProps {
  videoSrc: string;
}

export function VideoSection({ videoSrc }: VideoSectionProps) {
  const [isMuted, setIsMuted] = useState(true);
  const isPlaceholder = videoSrc.includes('placeholder') || !videoSrc;

  return (
    <section className={styles.section}>
      <div className="container">
        <ScrollReveal>
          <span className="section-tag">{'// THE REEL'}</span>
          <h2 className="section-header">See the work in motion.</h2>
          <p className="section-subheader">
            A cinematic glimpse into the creative direction, pace, and narrative strategy.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className={styles.videoContainer}>
            {isPlaceholder ? (
              <div className={styles.placeholder}>
                <div className={styles.placeholderGlow} />
                <div className={styles.placeholderContent}>
                  <div className={styles.playButton}>
                    <Film size={28} className={styles.playIcon} />
                  </div>
                  <div>
                    <h3 className={styles.placeholderTitle}>Montage Coming Soon</h3>
                    <p className={styles.placeholderText}>
                      Drop your intro video into <code className={styles.code}>public/videos/montage.mp4</code>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.videoWrapper}>
                <video
                  className={styles.video}
                  src={videoSrc}
                  muted={isMuted}
                  autoPlay
                  loop
                  playsInline
                />
                <div className={styles.controls}>
                  <button
                    className={styles.controlButton}
                    onClick={() => setIsMuted(!isMuted)}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
