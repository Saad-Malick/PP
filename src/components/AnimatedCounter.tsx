'use client';

import React, { useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  label: string;
  accentColor?: string;
}

function formatDisplay(value: string): string {
  const match = value.match(/^([^0-9.]*)([0-9.]+)([^0-9.]*)$/);
  if (!match) return value;
  const prefix = match[1] || '';
  const suffix = match[3] || '';
  return `${prefix}0${suffix}`;
}

export function AnimatedCounter({ value, label, accentColor }: AnimatedCounterProps) {
  const ref = useRef(null);
  const displayRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;

    const match = value.match(/^([^0-9.]*)([0-9.]+)([^0-9.]*)$/);
    if (!match) {
      if (displayRef.current) displayRef.current.textContent = value;
      hasAnimated.current = true;
      return;
    }

    const prefix = match[1] || '';
    const numberStr = match[2];
    const suffix = match[3] || '';
    const targetNumber = parseFloat(numberStr);
    const isDecimal = numberStr.includes('.');

    const controls = animate(0, targetNumber, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted = isDecimal ? latest.toFixed(1) : Math.floor(latest).toString();
        if (displayRef.current) displayRef.current.textContent = `${prefix}${formatted}${suffix}`;
      },
      onComplete: () => { hasAnimated.current = true; },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <span
        ref={displayRef}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
          fontWeight: 700,
          lineHeight: 1,
          background: accentColor
            ? `linear-gradient(135deg, ${accentColor}, ${accentColor}dd)`
            : 'var(--accent)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {formatDisplay(value)}
      </span>
      <span
        style={{
          fontSize: '0.875rem',
          color: 'var(--text-muted)',
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  );
}
