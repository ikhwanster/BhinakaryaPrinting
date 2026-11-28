import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS, QUALITY_HIGHLIGHTS } from '../data/siteConfig';
import { MaskedHeadline, ScrollTextReveal } from './MotionText';
import { ParallaxImage } from './ParallaxImage';

interface ProcessSectionProps {
  onRequestQuote: () => void;
}

export function ProcessSection({ onRequestQuote }: ProcessSectionProps) {
  const qualityRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: qualityRef,
    offset: ['start end', 'end start'],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <>
      {/* 4-Step Workflow */}
      <section id="proses" className="py-16 sm:py-20 lg:py-24 border-b border-[#141311]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
            <p className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
              02 · Alur Produksi
            </p>
            <MaskedHeadline
              as="h2"
              text="Dari file desain ke tangan Anda dalam empat langkah."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141311]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0.9, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pt-6 border-t-2 border-[#141311] flex flex-col gap-3"
              >
                <span className="font-mono text-2xl font-semibold text-[#C2185B] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-[#141311] tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{step.description}</p>
                <p className="text-xs text-[#57534E]/85 pt-1 leading-relaxed">{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Craftsmanship & Workshop Proof with Parallax + Scroll Text Reveal */}
      <section
        ref={qualityRef}
        id="keunggulan"
        className="py-16 sm:py-20 lg:py-24 bg-[#141311] text-[#FAFAF8] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Statement with Subtle Counter-Parallax & Scroll Text Reveal */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: textParallaxY }}
              className="lg:col-span-5 space-y-6 will-change-transform"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[#FAFAF8]/65">
                03 · Standar Kualitas
              </p>
              <MaskedHeadline
                as="h2"
                text="Layar Anda adalah awal; hasil fisik yang utuh adalah janji kami."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#FAFAF8]"
              />
              <ScrollTextReveal
                text="Setiap file punya peluang menjadi benda yang layak dipegang, dipajang, dan dibagikan. Kami menjaga akurasi warna, presisi potong, dan ketahanan material di setiap tahap pengerjaan."
                className="text-base sm:text-lg text-[#FAFAF8] leading-relaxed"
              />
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
                >
                  Konsultasikan Proyek Anda
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* 16:9 Craft Photography with Scroll Parallax */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/15">
                <ParallaxImage
                  src="/src/assets/images/workshop_craft_detail_1795907644104.jpg"
                  alt="Inspeksi hasil cetak dan proof warna menggunakan loupe pembesar di meja workshop Bhinakarya"
                  mode="section"
                  strength={8}
                  containerClassName="aspect-[16/9] w-full"
                  fallbackTitle="Kontrol Kualitas & Kalibrasi Warna Bhinakarya"
                />
              </div>
            </div>
          </div>

          {/* Adjacent Quality Highlights (Claim-to-Proof Adjacency) */}
          <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {QUALITY_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.metric}
                initial={{ opacity: 0.9, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-2"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[#F472B6]">
                  {item.metric}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#FAFAF8]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#FAFAF8]/75 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
