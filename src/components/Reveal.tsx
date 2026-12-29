import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from 'react';

type Direction = 'up' | 'left' | 'right' | 'scale' | 'none';

const hidden: Record<Direction, string> = {
  up: 'opacity-0 translate-y-8',
  left: 'opacity-0 -translate-x-10',
  right: 'opacity-0 translate-x-10',
  scale: 'opacity-0 scale-[0.96]',
  none: 'opacity-0',
};

const shown: Record<Direction, string> = {
  up: 'opacity-100 translate-y-0',
  left: 'opacity-100 translate-x-0',
  right: 'opacity-100 translate-x-0',
  scale: 'opacity-100 scale-100',
  none: 'opacity-100',
};

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}

/**
 * Scroll-triggered reveal wrapper. Content fades/slides in when it enters the
 * viewport and stays visible afterwards. Falls back to always-visible when the
 * user prefers reduced motion.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  className = '',
  style,
  as,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setRevealed(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Tag = (as ?? 'div') as ElementType;

  return (
    <Tag
      ref={ref}
      className={`transform-gpu transition-all ease-out will-change-transform ${
        revealed ? shown[direction] : hidden[direction]
      } ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
