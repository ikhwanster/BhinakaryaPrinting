import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

interface UseInViewObserverOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * Native IntersectionObserver hook for scroll-triggered editorial entrances.
 * Respects reduced-motion preferences and degrades gracefully if unsupported.
 */
export function useInViewObserver<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.08,
  rootMargin = '0px 0px -48px 0px',
  triggerOnce = true,
}: UseInViewObserverOptions = {}) {
  const ref = useRef<T>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isInView, setIsInView] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsInView(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            setIsInView(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, shouldReduceMotion, threshold, triggerOnce]);

  return { ref, isInView: shouldReduceMotion ? true : isInView };
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
  threshold?: number;
  rootMargin?: string;
}

/**
 * GPU-composited IntersectionObserver entrance wrapper using transform & opacity.
 */
export function EditorialReveal({
  children,
  className = '',
  delayMs = 0,
  yOffset = 20,
  threshold = 0.08,
  rootMargin = '0px 0px -40px 0px',
}: EditorialRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useInViewObserver<HTMLDivElement>({
    threshold,
    rootMargin,
    triggerOnce: true,
  });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translate3d(0, 0, 0)' : `translate3d(0, ${yOffset}px, 0)`,
        transitionProperty: 'opacity, transform',
        transitionDuration: '540ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: isInView ? `${delayMs}ms` : '0ms',
        willChange: isInView ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
