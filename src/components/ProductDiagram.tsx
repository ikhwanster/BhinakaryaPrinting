import type { ProductItem } from '../data/siteConfig';

interface ProductDiagramProps {
  type: ProductItem['diagramType'];
}

export function ProductDiagram({ type }: ProductDiagramProps) {
  switch (type) {
    case 'brochure':
      return (
        <svg
          viewBox="0 0 280 180"
          className="w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="280" height="180" fill="#F2F0EC" />
          {/* Tri-fold brochure architectural isometric panels */}
          <path d="M48 44L104 34V142L48 152V44Z" fill="#FAFAF8" stroke="#141311" strokeWidth="1.25" />
          <path d="M104 34L168 48V156L104 142V34Z" fill="#EBE8E1" stroke="#141311" strokeWidth="1.25" />
          <path d="M168 48L232 36V144L168 156V48Z" fill="#FAFAF8" stroke="#141311" strokeWidth="1.25" />
          <path d="M62 64H90" stroke="#C2185B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M62 78H92M62 88H86M62 98H90" stroke="#141311" strokeOpacity="0.45" strokeWidth="1.25" strokeLinecap="round" />
          <rect x="118" y="64" width="36" height="36" rx="2" stroke="#141311" strokeOpacity="0.5" strokeWidth="1.25" />
          <path d="M182 64H218M182 76H212M182 88H216" stroke="#141311" strokeOpacity="0.45" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );

    case 'poster':
      return (
        <svg
          viewBox="0 0 280 180"
          className="w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="280" height="180" fill="#F2F0EC" />
          {/* Framed fine-art poster proportions */}
          <rect x="78" y="20" width="124" height="140" rx="2" fill="#FAFAF8" stroke="#141311" strokeWidth="1.25" />
          <rect x="92" y="34" width="96" height="84" fill="#EBE8E1" stroke="#141311" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="140" cy="76" r="24" fill="#C2185B" fillOpacity="0.88" />
          <path d="M114 96L146 66L172 96" stroke="#141311" strokeWidth="1.25" />
          <path d="M94 132H158M94 142H134" stroke="#141311" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'merch':
      return (
        <svg
          viewBox="0 0 280 180"
          className="w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="280" height="180" fill="#F2F0EC" />
          {/* Tote bag + Ceramic mug + Sticker */}
          <path d="M64 62H136L142 146H58L64 62Z" fill="#FAFAF8" stroke="#141311" strokeWidth="1.25" />
          <path d="M84 62C84 42 116 42 116 62" stroke="#141311" strokeWidth="1.25" />
          <circle cx="100" cy="102" r="14" stroke="#C2185B" strokeWidth="2" />
          <rect x="166" y="78" width="44" height="58" rx="4" fill="#FAFAF8" stroke="#141311" strokeWidth="1.25" />
          <path d="M210 90H220C226 90 226 118 220 118H210" stroke="#141311" strokeWidth="1.25" />
          <circle cx="188" cy="52" r="12" fill="#EBE8E1" stroke="#141311" strokeWidth="1.25" />
        </svg>
      );

    case 'custom':
    default:
      return (
        <svg
          viewBox="0 0 280 180"
          className="w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="280" height="180" fill="#1D1B18" />
          {/* Architectural grid & isometric dieline */}
          <path
            d="M40 45H240M40 90H240M40 135H240M90 20V160M140 20V160M190 20V160"
            stroke="#FAFAF8"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <path
            d="M140 38L196 68V122L140 152L84 122V68L140 38Z"
            stroke="#FAFAF8"
            strokeWidth="1.5"
          />
          <path d="M84 68L140 98L196 68M140 98V152" stroke="#FAFAF8" strokeOpacity="0.65" strokeWidth="1.25" />
          <circle cx="140" cy="98" r="7" fill="#C2185B" />
          <path d="M62 34H74M68 28V40M206 144H218M212 138V150" stroke="#FAFAF8" strokeOpacity="0.45" strokeWidth="1.25" />
        </svg>
      );
  }
}
