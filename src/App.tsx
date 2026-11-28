import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PRODUCTS, type ProductItem } from './data/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/MotionText';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const MARQUEE_ITEMS = PRODUCTS.map((p) => p.name);

export default function App() {
  const [selectedFormProduct, setSelectedFormProduct] = useState<string>(PRODUCTS[0].name);
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProductForQuote = useCallback(
    (productName: string) => {
      setSelectedFormProduct(productName);
      setSelectionTimestamp(Date.now());
      scrollToSection('kontak');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#141311]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#141311] focus:text-white focus:text-sm"
        >
          Lewati ke konten utama
        </a>

        <Navbar onNavigate={scrollToSection} />

        <main id="main-content" className="flex-1">
          <HeroSection
            onExploreProducts={() => scrollToSection('produk')}
            onRequestQuote={() => scrollToSection('kontak')}
          />

          <KineticMarquee items={MARQUEE_ITEMS} />

          <ProductCatalog
            onSelectProductForQuote={handleSelectProductForQuote}
            onInspectProduct={(product) => setInspectedProduct(product)}
          />

          <ProcessSection onRequestQuote={() => scrollToSection('kontak')} />

          <ContactSection
            selectedProduct={selectedFormProduct}
            selectionTimestamp={selectionTimestamp}
          />
        </main>

        <Footer onNavigate={scrollToSection} />

        <ProductDetailModal
          product={inspectedProduct}
          onClose={() => setInspectedProduct(null)}
          onSelectForQuote={handleSelectProductForQuote}
        />
      </div>
    </MotionConfig>
  );
}
