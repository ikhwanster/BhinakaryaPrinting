import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SafeImage } from './SafeImage';
import { EditorialReveal } from './EditorialReveal';
import { MaskedHeadline, ScrollTextReveal } from './MotionText';

interface ParallaxShowcaseProps {
  onRequestQuote: () => void;
}

export function ParallaxShowcase({ onRequestQuote }: ParallaxShowcaseProps) {
  const stageRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Multi-speed parallax layers (background slow, midground steady, foreground fast)
  const bgLeftY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const bgRightY = useTransform(scrollYProgress, [0, 1], ['12%', '-14%']);
  const fgCardY = useTransform(scrollYProgress, [0, 1], ['48px', '-56px']);
  const trackLeftX = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);
  const trackRightX = useTransform(scrollYProgress, [0, 1], ['-12%', '6%']);

  return (
    <section
      ref={stageRef}
      aria-label="Eksplorasi kedalaman parallax karya Bhinakarya"
      className="relative bg-[#141311] text-[#FAFAF8] py-20 sm:py-24 lg:py-32 overflow-hidden border-b border-white/10"
    >
      {/* Scroll-Driven Opposite Horizontal Kinetic Tracks */}
      <div className="space-y-2 mb-12 sm:mb-16 select-none overflow-hidden" aria-hidden="true">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: trackLeftX }}
          className="flex w-max items-center gap-6 font-display font-bold text-2xl sm:text-4xl tracking-tight text-white/85 whitespace-nowrap will-change-transform"
        >
          <span>MINIATUR 3D ARSITEKTUR</span>
          <span className="text-[#C2185B]">/</span>
          <span>BUKU &amp; KATALOG EDITORIAL</span>
          <span className="text-[#C2185B]">/</span>
          <span>BANNER PAMERAN</span>
          <span className="text-[#C2185B]">/</span>
          <span>APPAREL CUSTOM</span>
          <span className="text-[#C2185B]">/</span>
          <span>MINIATUR 3D ARSITEKTUR</span>
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { x: trackRightX }}
          className="flex w-max items-center gap-6 font-mono text-xs sm:text-sm uppercase tracking-widest text-white/55 whitespace-nowrap will-change-transform"
        >
          <span>PROOF WARNA CMYK</span>
          <span>·</span>
          <span>LASER CUTTING PRESISI</span>
          <span>·</span>
          <span>SABLON &amp; DTF</span>
          <span>·</span>
          <span>HARDCOVER &amp; PERFECT BINDING</span>
          <span>·</span>
          <span>PROOF WARNA CMYK</span>
          <span>·</span>
          <span>LASER CUTTING PRESISI</span>
        </motion.div>
      </div>

      {/* Multi-Plane Visual & Editorial Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Layer 1: Left Parallax Frame (Slow Drift Downward) */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: bgLeftY }}
              className="rounded-2xl overflow-hidden border border-white/15 bg-[#1D1B18] will-change-transform"
            >
              <SafeImage
                src="/src/assets/images/service_3d_miniature_1795907642875.jpg"
                alt="Maket arsitektur miniatur 3D dengan detail jendela dan struktur presisi"
                containerClassName="aspect-[4/3] w-full"
                fallbackTitle="Miniatur 3D Arsitektur"
              />
              <div className="px-4 py-3 flex items-center justify-between text-xs font-mono text-white/70 border-t border-white/10">
                <span>01 · Maket &amp; 3D</span>
                <span>Skala Presisi</span>
              </div>
            </motion.div>
          </div>

          {/* Layer 2: Center Editorial Narrative */}
          <div className="lg:col-span-4 order-1 lg:order-2 space-y-6 text-left lg:text-center">
            <EditorialReveal yOffset={16}>
              <p className="font-mono text-xs uppercase tracking-wider text-[#F472B6]">
                Multi-Dimensi Produksi
              </p>
              <MaskedHeadline
                as="h2"
                text="Dari bidang datar hingga bentuk tiga dimensi."
                className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAF8]"
              />
            </EditorialReveal>

            <ScrollTextReveal
              text="Setiap media memerlukan perlakuan berbeda—ketebalan kertas, kerapatan tinta, hingga detail rakitan maket. Kami menyatukan semuanya dalam satu standar kerja."
              className="text-sm sm:text-base text-white/80 leading-relaxed"
            />

            <div className="pt-2 flex lg:justify-center">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
              >
                Diskusikan Proyek
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Layer 3 & 4: Right Stacked Parallax Cards Moving at Distinct Speeds */}
          <div className="lg:col-span-4 order-3 space-y-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: bgRightY }}
              className="rounded-2xl overflow-hidden border border-white/15 bg-[#1D1B18] will-change-transform"
            >
              <SafeImage
                src="/src/assets/images/service_print_editorial_1795907643047.jpg"
                alt="Buku hardcover editorial, brosur lipat, dan poster cetak studio"
                containerClassName="aspect-[4/3] w-full"
                fallbackTitle="Cetak & Publikasi Editorial"
              />
              <div className="px-4 py-3 flex items-center justify-between text-xs font-mono text-white/70 border-t border-white/10">
                <span>04 · Buku &amp; Brosur</span>
                <span>Jilid &amp; Finishing</span>
              </div>
            </motion.div>

            <motion.div
              style={shouldReduceMotion ? undefined : { y: fgCardY }}
              className="rounded-2xl overflow-hidden border border-white/15 bg-[#1D1B18] lg:ml-8 will-change-transform"
            >
              <SafeImage
                src="/src/assets/images/service_apparel_merch_1795907642419.jpg"
                alt="Kaos katun custom bersama tote bag kanvas dan mug keramik"
                containerClassName="aspect-[16/10] w-full"
                fallbackTitle="Apparel & Merchandise Custom"
              />
              <div className="px-4 py-3 flex items-center justify-between text-xs font-mono text-white/70 border-t border-white/10">
                <span>06 · Apparel &amp; Merch</span>
                <span>DTF &amp; Sablon</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
