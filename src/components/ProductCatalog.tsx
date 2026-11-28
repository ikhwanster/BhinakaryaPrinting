import { ArrowUpRight, Info } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/siteConfig';
import { ProductDiagram } from './ProductDiagram';
import { MaskedHeadline } from './MotionText';
import { ParallaxImage } from './ParallaxImage';
import { EditorialReveal } from './EditorialReveal';

interface ProductCatalogProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  onSelectProductForQuote: (productName: string) => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function ProductCatalog({
  activeCategory,
  onCategoryChange,
  onSelectProductForQuote,
  onInspectProduct,
}: ProductCatalogProps) {
  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="produk" className="py-16 sm:py-20 lg:py-24 border-b border-[#141311]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Interactive Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 lg:mb-12">
          <EditorialReveal className="max-w-2xl space-y-3" yOffset={16}>
            <p className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
              01 · Katalog Layanan
            </p>
            <MaskedHeadline
              as="h2"
              text="Delapan layanan cetak dan fabrikasi dalam satu workshop."
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141311]"
            />
            <p className="text-base text-[#57534E]">
              Pilih kategori untuk menyaring layanan, periksa spesifikasi bahan, atau langsung lanjut ke formulir penawaran.
            </p>
          </EditorialReveal>

          {/* Interactive Filter Controls (Buttons, never static pills) */}
          <EditorialReveal delayMs={90} yOffset={12} className="self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Filter kategori produk"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2F0EC] rounded-xl border border-[#141311]/8"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B] ${
                      isActive
                        ? 'bg-white text-[#141311] shadow-xs border border-[#141311]/10'
                        : 'text-[#57534E] hover:text-[#141311]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </EditorialReveal>
        </div>

        {/* Asymmetric Editorial Grid with IntersectionObserver Card Entrances */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => {
            const isDarkCustom = product.id === 'custom';
            const spanWide = activeCategory === 'all' && product.featured;

            return (
              <EditorialReveal
                key={`${activeCategory}-${product.id}`}
                delayMs={(index % 3) * 75}
                yOffset={22}
                className={`flex ${
                  spanWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <article
                  className={`group w-full flex flex-col justify-between rounded-2xl border overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5 ${
                    isDarkCustom
                      ? 'bg-[#141311] text-[#FAFAF8] border-[#141311]'
                      : 'bg-white text-[#141311] border-[#141311]/10'
                  }`}
                >
                  <div
                    className={`flex flex-col ${
                      spanWide ? 'lg:flex-row lg:items-stretch' : ''
                    } h-full`}
                  >
                    {/* Visual Media Block with subtle Parallax on Photos */}
                    <div
                      className={`${
                        spanWide ? 'lg:w-[48%] lg:shrink-0' : 'w-full'
                      } overflow-hidden border-b ${
                        spanWide ? 'lg:border-b-0 lg:border-r' : ''
                      } ${isDarkCustom ? 'border-white/10' : 'border-[#141311]/8'}`}
                    >
                      {product.imageUrl ? (
                        <ParallaxImage
                          src={product.imageUrl}
                          alt={product.imageAlt ?? product.name}
                          mode="section"
                          strength={5}
                          containerClassName={
                            spanWide ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                          }
                          imageClassName="group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                          fallbackTitle={product.name}
                        />
                      ) : (
                        <div
                          className={`${
                            spanWide
                              ? 'aspect-[4/3] lg:aspect-auto lg:h-full min-h-[220px]'
                              : 'aspect-[4/3]'
                          }`}
                        >
                          <ProductDiagram type={product.diagramType} />
                        </div>
                      )}
                    </div>

                    {/* Content Block (Zero-Pill Metadata) */}
                    <div className="flex flex-col justify-between flex-1 p-6 sm:p-7 gap-6">
                      <div className="space-y-3">
                        <div
                          className={`flex items-center gap-2 text-xs font-mono tabular-nums ${
                            isDarkCustom ? 'text-[#FAFAF8]/65' : 'text-[#57534E]'
                          }`}
                        >
                          <span>{product.number}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.turnaround}</span>
                        </div>

                        <h3 className="font-display text-2xl font-bold tracking-tight">
                          {product.name}
                        </h3>

                        <p
                          className={`text-sm sm:text-base leading-relaxed ${
                            isDarkCustom ? 'text-[#FAFAF8]/80' : 'text-[#57534E]'
                          }`}
                        >
                          {product.shortDesc}
                        </p>

                        {/* Unboxed material specs */}
                        <p
                          className={`pt-1 text-xs leading-relaxed ${
                            isDarkCustom ? 'text-[#FAFAF8]/65' : 'text-[#57534E]'
                          }`}
                        >
                          <span className="font-semibold">Opsi bahan: </span>
                          {product.materials.slice(0, 3).join(' · ')}
                        </p>
                      </div>

                      {/* Working Action Row */}
                      <div
                        className={`pt-4 border-t flex items-center justify-between gap-3 ${
                          isDarkCustom ? 'border-white/12' : 'border-[#141311]/10'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B] ${
                            isDarkCustom
                              ? 'text-[#FAFAF8]/85 hover:bg-white/10'
                              : 'text-[#57534E] hover:text-[#141311] hover:bg-[#F2F0EC]'
                          }`}
                        >
                          <Info className="w-4 h-4" aria-hidden="true" />
                          Spesifikasi
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProductForQuote(product.name)}
                          className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B] ${
                            isDarkCustom
                              ? 'bg-[#C2185B] text-white hover:bg-[#A3134B]'
                              : 'bg-[#141311] text-white hover:bg-[#C2185B]'
                          }`}
                        >
                          Pesan Sekarang
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
