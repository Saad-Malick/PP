'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

interface AnimatedCounterProps {
  value: string;
  label: string;
  accentColor?: string;
}

export function AnimatedCounter({ value, label, accentColor }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    // Parse the number, prefix, and suffix
    const match = value.match(/^([^0-9.]*)([0-9.]+)([^0-9.]*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || '';
    const numberStr = match[2];
    const suffix = match[3] || '';
    const targetNumber = parseFloat(numberStr);
    const isDecimal = numberStr.includes('.');

    // Animate the number
    const count = animate(0, targetNumber, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (latest) => {
        const formattedNumber = isDecimal ? latest.toFixed(1) : Math.floor(latest).toString();
        setDisplayValue(`${prefix}${formattedNumber}${suffix}`);
      },
    });

    return () => count.stop();
  }, [isInView, value]);

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column' }}>
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 700,
          color: accentColor || 'var(--accent)',
          lineHeight: 1,
        }}
      >
        {displayValue}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          marginTop: '0.5rem',
        }}
      >
        {label}
      </span>
    </div>
  );
}
