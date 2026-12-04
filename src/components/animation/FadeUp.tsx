import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type FadeUpTag =
  | 'div'
  | 'span'
  | 'p'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'section'
  | 'article'
  | 'li';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

export interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  direction?: RevealDirection;
  distance?: number;
  scale?: number;
  amount?: number | 'some' | 'all';
  className?: string;
  style?: React.CSSProperties;
  as?: FadeUpTag;
  once?: boolean;
}

const motionTagMap = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  section: motion.section,
  article: motion.article,
  li: motion.li,
} as const;

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'down':
      return { x: 0, y: -distance };
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  delay = 0,
  duration = 0.65,
  y = 24,
  direction = 'up',
  distance,
  scale = 1,
  amount = 0.08,
  className = '',
  style = {},
  as = 'div',
  once = true,
}) => {
  const prefersReduced = useReducedMotion();
  const MotionComponent = motionTagMap[as] || motion.div;

  if (prefersReduced) {
    return (
      <MotionComponent className={className} style={style}>
        {children}
      </MotionComponent>
    );
  }

  const resolvedDistance = distance ?? y;
  const offset = getOffset(direction, resolvedDistance);

  const motionProps: HTMLMotionProps<any> = {
    initial: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
      ...(scale !== 1 ? { scale } : {}),
    },
    whileInView: {
      opacity: 1,
      x: 0,
      y: 0,
      ...(scale !== 1 ? { scale: 1 } : {}),
    },
    viewport: { once, amount },
    transition: {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
    className,
    style,
  };

  return <MotionComponent {...motionProps}>{children}</MotionComponent>;
};
