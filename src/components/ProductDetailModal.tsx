import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProductItem } from '../data/siteConfig';
import { SafeImage } from './SafeImage';
import { ProductDiagram } from './ProductDiagram';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onSelectForQuote: (productName: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectForQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141311]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAFAF8] text-[#141311] rounded-2xl border border-[#141311]/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAFAF8]/95 backdrop-blur-xs border-b border-[#141311]/10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] tabular-nums">
            <span>{product.number}</span>
            <span aria-hidden="true">·</span>
            <span>{product.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail layanan"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#57534E] hover:text-[#141311] hover:bg-[#F2F0EC] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media */}
        <div className="border-b border-[#141311]/10">
          {product.imageUrl ? (
            <SafeImage
              src={product.imageUrl}
              alt={product.imageAlt ?? product.name}
              containerClassName="aspect-[16/9] w-full"
              fallbackTitle={product.name}
            />
          ) : (
            <div className="aspect-[16/9] w-full">
              <ProductDiagram type={product.diagramType} />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h3
              id="product-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            >
              {product.name}
            </h3>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {product.fullDesc}
            </p>
          </div>

          {/* Spec Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#141311]/10">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2">
                Pilihan Material
              </h4>
              <ul className="space-y-1.5 text-sm text-[#141311]">
                {product.materials.map((mat) => (
                  <li key={mat}>· {mat}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2">
                Opsi Finishing
              </h4>
              <ul className="space-y-1.5 text-sm text-[#141311]">
                {product.finishing.map((fin) => (
                  <li key={fin}>· {fin}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lead time & Minimum order */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#F2F0EC] border border-[#141311]/8">
            <div>
              <p className="font-mono text-xs text-[#57534E]">Estimasi Pengerjaan</p>
              <p className="mt-1 text-sm font-semibold text-[#141311] tabular-nums">
                {product.turnaround}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-[#57534E]">Minimum Pemesanan</p>
              <p className="mt-1 text-sm font-semibold text-[#141311] tabular-nums">
                {product.minOrder}
              </p>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#141311] hover:bg-[#F2F0EC] rounded-lg transition-colors duration-150 cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectForQuote(product.name);
                onClose();
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 cursor-pointer"
            >
              {product.ctaLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
