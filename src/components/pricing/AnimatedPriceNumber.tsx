import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { formatINR } from '../../lib/pricingCalculator';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnimatedPriceNumberProps {
  value: number;
  suffix?: string;
  className?: string;
}

export const AnimatedPriceNumber: React.FC<AnimatedPriceNumberProps> = ({
  value,
  suffix = '',
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(value);
  const previousRef = useRef<number>(value);

  useEffect(() => {
    if (prefersReduced) {
      previousRef.current = value;
      return;
    }

    const from = previousRef.current;
    previousRef.current = value;

    if (from === value) return;

    const controls = animate(from, value, {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => {
      controls.stop();
    };
  }, [value, prefersReduced]);

  return (
    <span className={className} aria-live="polite">
      {formatINR(prefersReduced ? value : displayValue)}
      {suffix}
    </span>
  );
};
