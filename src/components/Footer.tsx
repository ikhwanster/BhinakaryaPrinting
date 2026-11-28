import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#141311] text-[#FAFAF8] py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/15">
          <div className="space-y-2 max-w-md">
            <p className="font-display text-2xl font-bold tracking-tight">
              {SITE_CONFIG.brandFull}
            </p>
            <p className="text-sm text-[#FAFAF8]/70 leading-relaxed">
              Mitra cetak digital, publikasi editorial, apparel custom, dan fabrikasi miniatur 3D untuk individu, UMKM, hingga kebutuhan korporat.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-6 text-sm">
            {[
              { id: 'produk', label: 'Produk' },
              { id: 'proses', label: 'Proses' },
              { id: 'keunggulan', label: 'Keunggulan' },
              { id: 'kontak', label: 'Kontak' },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-[#FAFAF8]/80 hover:text-white transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAFAF8]/60">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. Seluruh hak cipta dilindungi.</p>
          <p>
            {SITE_CONFIG.contact.email} · {SITE_CONFIG.contact.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
