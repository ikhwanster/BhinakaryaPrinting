import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'produk', label: 'Produk' },
  { id: 'proses', label: 'Proses' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'kontak', label: 'Kontak' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAF8]/92 backdrop-blur-md border-b border-[#141311]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#141311] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2185B] rounded-sm"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="text-sm font-medium text-[#57534E] hover:text-[#141311] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C2185B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2185B] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('kontak')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
          >
            Minta Penawaran
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#141311]/12 text-[#141311] hover:bg-[#F2F0EC] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-Driven Reading Progress Hairline */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="h-[2px] w-full origin-left bg-[#C2185B] will-change-transform"
        />
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#141311]/10 bg-[#FAFAF8] px-4 pt-3 pb-5 space-y-1 shadow-sm"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-[#141311] hover:bg-[#F2F0EC] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('kontak')}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 cursor-pointer"
            >
              Minta Penawaran
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
