import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SafeImage } from './SafeImage';

interface ParallaxImageProps {
  src?: string;
  alt: string;
  containerClassName?: string;
  imageClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
  mode?: 'hero' | 'section';
  strength?: number;
}

/**
 * Scroll-linked parallax image container using compositor-only transform (y + subtle scale).
 */
export function ParallaxImage({
  src,
  alt,
  containerClassName = '',
  imageClassName = '',
  priority = false,
  fallbackTitle,
  mode = 'section',
  strength = 7,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: mode === 'hero' ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  const yRange =
    mode === 'hero'
      ? ['0%', `${strength}%`]
      : [`-${strength}%`, `${strength}%`];

  const scaleRange = mode === 'hero' ? [1.06, 1] : [1.1, 1.1];

  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${containerClassName}`}>
      {shouldReduceMotion ? (
        <SafeImage
          src={src}
          alt={alt}
          priority={priority}
          fallbackTitle={fallbackTitle}
          containerClassName="w-full h-full"
          className={imageClassName}
        />
      ) : (
        <motion.div
          style={{ y, scale }}
          className="w-full h-full will-change-transform"
        >
          <SafeImage
            src={src}
            alt={alt}
            priority={priority}
            fallbackTitle={fallbackTitle}
            containerClassName="w-full h-full"
            className={imageClassName}
          />
        </motion.div>
      )}
    </div>
  );
}
