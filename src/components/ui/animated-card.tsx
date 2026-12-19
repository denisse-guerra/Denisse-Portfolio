import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

// Adapted from the AnimatedJobCard component: same 3D tilt and spring physics,
// but it wraps any content (here, project cards) and uses the site's Dark Miami tokens
// instead of shadcn's theme variables, which this project doesn't define.

export interface AnimatedCardProps {
  children: React.ReactNode;
  /** Color of the 4px top border */
  accent?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  ariaLabel?: string;
  tabIndex?: number;
}

export const AnimatedCard = ({
  children,
  accent = 'var(--cta)',
  className,
  style,
  onClick,
  onKeyDown,
  ariaLabel,
  tabIndex,
}: AnimatedCardProps) => {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = React.useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || reduceMotion) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left - width / 2);
    mouseY.set(e.clientY - top - height / 2);
  };

  const onMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Mouse position becomes a gentle 3D rotation; springs give the smooth return.
  const rotateX = useTransform(mouseY, [-150, 150], [10, -10]);
  const rotateY = useTransform(mouseX, [-150, 150], [-10, 10]);
  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: 'preserve-3d',
        borderTop: `4px solid ${accent}`,
        ...style,
      }}
      className={cn('dm-card transform-gpu transition-shadow duration-300 hover:shadow-2xl', className)}
      aria-label={ariaLabel}
      tabIndex={tabIndex}
    >
      <div style={{ transform: 'translateZ(20px)' }} className="flex flex-col gap-4">
        {children}
      </div>
    </motion.div>
  );
};

export default AnimatedCard;
