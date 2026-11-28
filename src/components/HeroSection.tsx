import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { KineticKeyword, MaskedHeadline } from './MotionText';
import { ParallaxImage } from './ParallaxImage';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onRequestQuote: () => void;
}

const KINETIC_SERVICES = [
  'miniatur 3D',
  'buku editorial',
  'banner pameran',
  'kaos custom',
  'merchandise',
];

export function HeroSection({ onExploreProducts, onRequestQuote }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Differential multi-layer hero parallax speeds
  const copyLayerY = useTransform(scrollYProgress, [0, 1], ['0px', '32px']);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], ['0px', '-44px']);

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[#141311]/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Layer 1: Editorial Copy Moving Slightly Slower on Scroll */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: copyLayerY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 lg:mb-14 will-change-transform"
        >
          <div className="lg:col-span-7 space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-[#57534E]"
            >
              Bhinakarya Digital Printing · Percetakan &amp; Fabrikasi Custom
            </motion.p>

            <MaskedHeadline
              as="h1"
              text="Cetak ide digital menjadi karya fisik yang presisi."
              className="font-display font-bold tracking-tight text-[#141311] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] max-w-2xl"
              delay={0.05}
              immediate={true}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start gap-6"
          >
            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
              Mulai dari{' '}
              <KineticKeyword
                words={KINETIC_SERVICES}
                className="font-semibold text-[#C2185B]"
              />{' '}
              hingga proyek khusus—kirim file Anda, kami kerjakan dengan detail warna dan bahan yang terjaga.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
              >
                Minta Penawaran
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-medium text-[#141311] bg-transparent hover:bg-[#F2F0EC] border border-[#141311]/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
              >
                Lihat 8 Layanan
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Layer 2 & 3: Focal 16:9 Parallax Stage + Floating Foreground Proof Card */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden border border-[#141311]/10 bg-[#F2F0EC]">
            <ParallaxImage
              src="/src/assets/images/hero_print_studio_1795907642313.jpg"
              alt="Meja kerja studio percetakan Bhinakarya menampilkan maket miniatur 3D arsitektur, buku cetak, sampel warna CMYK, dan poster desain"
              priority={true}
              mode="hero"
              strength={10}
              containerClassName="aspect-[16/9] w-full"
              fallbackTitle="Studio Percetakan & Fabrikasi Bhinakarya"
            />
          </div>

          {/* Foreground Parallax Floating Card */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: floatingCardY }}
            className="mt-4 lg:mt-0 lg:absolute lg:right-6 lg:-bottom-6 z-10 max-w-sm rounded-xl bg-[#FAFAF8]/95 backdrop-blur-md border border-[#141311]/12 p-4 sm:p-5 shadow-md will-change-transform"
          >
            <p className="font-mono text-xs text-[#57534E]">
              Workshop Proof · Pra-Cetak
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#141311] leading-snug">
              Uji warna CMYK &amp; sampel material sebelum produksi massal dimulai.
            </p>
            <button
              type="button"
              onClick={onExploreProducts}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2185B] hover:text-[#A3134B] transition-colors cursor-pointer"
            >
              Jelajahi Katalog 8 Layanan
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Clean Unboxed Capability Strip (Zero-Pill) */}
        <div className="mt-8 lg:mt-14 pt-6 border-t border-[#141311]/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-xs text-[#57534E] tabular-nums">08 Lini Layanan</p>
            <p className="mt-1 text-sm font-semibold text-[#141311]">Cetak Kertas, Kain &amp; 3D</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#57534E] tabular-nums">4 Tahap Terukur</p>
            <p className="mt-1 text-sm font-semibold text-[#141311]">Proof Sebelum Produksi</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#57534E] tabular-nums">Satuan &amp; Korporat</p>
            <p className="mt-1 text-sm font-semibold text-[#141311]">Fleksibel Sesuai Skala</p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#57534E] tabular-nums">Konsultasi Bahan</p>
            <p className="mt-1 text-sm font-semibold text-[#141311]">Estimasi Transparan</p>
          </div>
        </div>
      </div>
    </section>
  );
}
