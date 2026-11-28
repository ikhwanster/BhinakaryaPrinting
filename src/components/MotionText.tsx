import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useInViewObserver } from './EditorialReveal';

interface MaskedHeadlineProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

/**
 * Editorial masked word-by-word reveal triggered by IntersectionObserver (or immediately for hero).
 * Preserves semantic text accessibility and balanced line wrapping.
 */
export function MaskedHeadline({
  text,
  className = '',
  as = 'h2',
  delay = 0,
  immediate = false,
}: MaskedHeadlineProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useInViewObserver<HTMLHeadingElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -36px 0px',
    triggerOnce: true,
  });

  const words = text.split(' ');
  const Tag = as;
  const active = immediate || isInView;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em] -mb-[0.06em]"
          aria-hidden="true"
        >
          <span
            className="inline-block will-change-transform"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 108%, 0)',
              transitionProperty: 'opacity, transform',
              transitionDuration: '520ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: active ? `${Math.round((delay + index * 0.045) * 1000)}ms` : '0ms',
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface KineticKeywordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Smooth vertical-swap inline keyword cycler for hero focal copy.
 */
export function KineticKeyword({
  words,
  intervalMs = 2600,
  className = '',
}: KineticKeywordProps) {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || words.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs, shouldReduceMotion, words.length]);

  const currentWord = words[index] ?? words[0];

  if (shouldReduceMotion) {
    return <span className={className}>{currentWord}</span>;
  }

  return (
    <span className={`inline-grid overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentWord}
          initial={{ y: '75%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-75%', opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 inline-block will-change-transform"
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ word, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.3, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className="inline-block mr-[0.26em] last:mr-0 will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

interface ScrollTextRevealProps {
  text: string;
  className?: string;
}

/**
 * Scroll-scrubbed editorial statement where words illuminate smoothly as the visitor scrolls.
 */
export function ScrollTextReveal({ text, className = '' }: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.52'],
  });

  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.12);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

interface KineticMarqueeProps {
  items: string[];
}

/**
 * Quiet editorial horizontal ticker highlighting Bhinakarya capabilities.
 */
export function KineticMarquee({ items }: KineticMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div
      className="border-b border-[#141311]/10 bg-[#F2F0EC] overflow-hidden py-3.5 select-none"
      aria-label="Ringkasan layanan cetak Bhinakarya"
    >
      {shouldReduceMotion ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-wider text-[#57534E]">
          {items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex w-max items-center gap-8 will-change-transform"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 28,
            ease: 'linear',
          }}
        >
          {track.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 text-xs sm:text-sm font-mono uppercase tracking-wider text-[#57534E] whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#C2185B]">
                /
              </span>
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
