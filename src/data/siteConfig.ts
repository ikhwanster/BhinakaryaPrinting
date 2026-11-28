export type ProductCategory =
  | 'all'
  | '3d-custom'
  | 'cetak-publikasi'
  | 'promosi-display'
  | 'apparel-merch';

export interface ProductItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  materials: string[];
  finishing: string[];
  turnaround: string;
  minOrder: string;
  ctaLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  featured?: boolean;
  diagramType: 'miniature' | 'banner' | 'brochure' | 'book' | 'poster' | 'apparel' | 'merch' | 'custom';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface SocialChannel {
  id: 'instagram' | 'whatsapp' | 'tiktok' | 'linkedin';
  label: string;
  handlePlaceholder: string;
  url: string;
  description: string;
}

/**
 * Konfigurasi Kontak & Media Sosial Bhinakarya.
 * Ganti nilai placeholder di bawah ini dengan data resmi workshop Anda.
 */
export const SITE_CONFIG = {
  brandName: 'Bhinakarya',
  brandFull: 'Bhinakarya Digital Printing',
  tagline: 'Percetakan Digital & Fabrikasi Custom',
  contact: {
    whatsappDisplay: '[NOMOR WHATSAPP]',
    whatsappDigits: '6281200000000', // Ganti dengan nomor WhatsApp aktif (tanpa + atau spasi)
    email: '[ALAMAT EMAIL]',
    workshopAddress: '[ALAMAT WORKSHOP]',
    operatingHours: '[JAM OPERASIONAL]',
  },
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handlePlaceholder: '[AKUN INSTAGRAM]',
      url: 'https://instagram.com/[USERNAME_INSTAGRAM]',
      description: 'Katalog hasil cetak harian & portofolio maket',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handlePlaceholder: '[NOMOR WHATSAPP]',
      url: 'https://wa.me/6281200000000',
      description: 'Konsultasi cepat bahan, ukuran & kirim file',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handlePlaceholder: '[AKUN TIKTOK]',
      url: 'https://tiktok.com/@[USERNAME_TIKTOK]',
      description: 'Proses produksi 3D printing, sablon & jilid',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handlePlaceholder: '[PROFIL LINKEDIN]',
      url: 'https://linkedin.com/company/[SLUG_PERUSAHAAN]',
      description: 'Kemitraan pengadaan korporat & event skala besar',
    },
  ] as SocialChannel[],
};

export const CATEGORY_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Semua Layanan' },
  { id: '3d-custom', label: '3D & Custom' },
  { id: 'cetak-publikasi', label: 'Cetak & Publikasi' },
  { id: 'promosi-display', label: 'Promosi & Display' },
  { id: 'apparel-merch', label: 'Apparel & Merch' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'miniatur-3d',
    number: '01',
    name: 'Miniatur 3D',
    category: '3d-custom',
    categoryLabel: '3D & Custom',
    shortDesc:
      'Maket arsitektur, prototipe produk, hingga model skala presisi menggunakan cetak 3D resin/filamen dan laser cutting.',
    fullDesc:
      'Pembuatan maket bangunan, kawasan, stadion, prototipe produk industri, hingga figur custom dengan toleransi detail tinggi. Dikerjakan dengan kombinasi cetak 3D presisi, pemotongan laser akrilik/kayu, serta perakitan dan pengecatan manual oleh tim workshop.',
    materials: ['Resin SLA Presisi', 'Filamen PLA/PETG', 'Akrilik & PVC Board', 'Kayu Balsa / Plywood'],
    finishing: ['Sanding Halus', 'Primer & Cat Airbrush', 'Pencahayaan LED Opsional', 'Box Pelindung Akrilik'],
    turnaround: '4–10 hari kerja',
    minOrder: '1 unit proyek',
    ctaLabel: 'Pesan Miniatur 3D',
    imageUrl: '/src/assets/images/service_3d_miniature_1795907642875.jpg',
    imageAlt: 'Miniatur bangunan arsitektur hasil cetak 3D dan laser cutting di atas meja studio Bhinakarya',
    featured: true,
    diagramType: 'miniature',
  },
  {
    id: 'banner',
    number: '02',
    name: 'Banner',
    category: 'promosi-display',
    categoryLabel: 'Promosi & Display',
    shortDesc:
      'Banner indoor dan outdoor, roll-up stand, serta X-banner dengan ketajaman warna tinggi untuk toko dan pameran.',
    fullDesc:
      'Solusi media promosi format besar untuk booth pameran, gerai ritel, seminar, dan kampanye luar ruang. Menggunakan tinta eco-solvent dan UV yang tahan cuaca dengan rangka aluminium kokoh.',
    materials: ['Flexi Korea 440gr', 'Albatros Indoor', 'Luster Photo', 'Backlit Film'],
    finishing: ['Roll-Up Aluminium', 'X-Banner / Y-Banner', 'Laminasi Doff / Glossy', 'Mata Ayam & Selongsong'],
    turnaround: '1–2 hari kerja',
    minOrder: '1 buah',
    ctaLabel: 'Pesan Banner',
    imageUrl: '/src/assets/images/service_banner_display_1795907643520.jpg',
    imageAlt: 'Roll-up banner dan poster display pameran di ruang galeri modern',
    diagramType: 'banner',
  },
  {
    id: 'brosur',
    number: '03',
    name: 'Brosur',
    category: 'cetak-publikasi',
    categoryLabel: 'Cetak & Publikasi',
    shortDesc:
      'Flyer promosi, brosur lipat dua atau tiga, dan katalog ringkas untuk memperkenalkan produk serta profil bisnis.',
    fullDesc:
      'Cetak brosur dan materi pemasaran harian dengan lipatan presisi dan warna konsisten dari lembar pertama hingga terakhir. Cocok untuk company profile ringkas, menu, dan distribusi acara.',
    materials: ['Art Paper 120–150gr', 'Art Carton 210–260gr', 'Matte Paper', 'Kertas Daur Ulang Tekstur'],
    finishing: ['Lipat 2 / Lipat 3 (Tri-fold)', 'Laminasi Matte / Glossy', 'Spot UV Parsial', 'Potong Presisi'],
    turnaround: '1–3 hari kerja',
    minOrder: '50 lembar',
    ctaLabel: 'Pesan Brosur',
    diagramType: 'brochure',
  },
  {
    id: 'buku',
    number: '04',
    name: 'Buku',
    category: 'cetak-publikasi',
    categoryLabel: 'Cetak & Publikasi',
    shortDesc:
      'Buku tahunan, majalah, laporan tahunan, dan katalog produk dengan opsi jilid softcover, hardcover, atau spiral.',
    fullDesc:
      'Produksi buku dan publikasi berskala kecil maupun besar dengan kontrol register halaman dan kekuatan jilid yang teruji. Mendukung pencetakan on-demand maupun cetak massal untuk korporasi, kampus, dan penerbit independen.',
    materials: ['HVS 80–100gr', 'Bookpaper Krem', 'Art Paper 120–150gr', 'Board Hardcover Linen'],
    finishing: ['Jilid Lem Panas (Perfect Binding)', 'Hardcover Jahit Benang', 'Spiral Kawat', 'Foil Emas / Emboss'],
    turnaround: '3–7 hari kerja',
    minOrder: '10 eksemplar',
    ctaLabel: 'Pesan Buku',
    imageUrl: '/src/assets/images/service_print_editorial_1795907643047.jpg',
    imageAlt: 'Buku hardcover, brosur lipat, dan cetakan editorial di atas kertas arsip studio',
    diagramType: 'book',
  },
  {
    id: 'poster',
    number: '05',
    name: 'Poster',
    category: 'promosi-display',
    categoryLabel: 'Promosi & Display',
    shortDesc:
      'Poster ukuran A3 hingga A0+ dengan pilihan kertas foto, matte, maupun kanvas untuk dinding dan pameran seni.',
    fullDesc:
      'Pencetakan poster resolusi tinggi dengan gamut warna luas untuk kebutuhan pameran visual, dekorasi interior studio, hingga publikasi acara. Tersedia dengan opsi bingkai atau tabung pengiriman.',
    materials: ['Art Carton 260gr', 'Luster Photo Paper', 'Matte Fine Art 230gr', 'Kanvas Katun'],
    finishing: ['Tanpa Bingkai (Gulung Tabung)', 'Laminasi Anti-Silau', 'Mounting Foamboard', 'Bingkai Kayu Minimalis'],
    turnaround: '1–2 hari kerja',
    minOrder: '1 lembar',
    ctaLabel: 'Pesan Poster',
    diagramType: 'poster',
  },
  {
    id: 'kaos',
    number: '06',
    name: 'Kaos',
    category: 'apparel-merch',
    categoryLabel: 'Apparel & Merch',
    shortDesc:
      'Kaos custom sablon plastisol maupun cetak digital DTF untuk seragam tim, komunitas, acara, dan lini pakaian.',
    fullDesc:
      'Produksi kaos custom dengan pilihan katun combed premium yang nyaman dipakai seharian. Mendukung cetak satuan DTF berdetail penuh warna hingga sablon manual presisi untuk kebutuhan ratusan potong.',
    materials: ['Cotton Combed 24s / 30s', 'Heavyweight Cotton 16s', 'Dry-Fit Olahraga', 'Polo Lacoste CVC'],
    finishing: ['Cetak Digital DTF', 'Sablon Plastisol / Discharge', 'Bordir Komputer', 'Label Leher & Kemas Satuan'],
    turnaround: '3–7 hari kerja',
    minOrder: '1 pcs (DTF) / 12 pcs (Sablon)',
    ctaLabel: 'Pesan Kaos',
    imageUrl: '/src/assets/images/service_apparel_merch_1795907642419.jpg',
    imageAlt: 'Kaos katun custom bersama tote bag kanvas dan mug keramik di atas meja batu travertine',
    diagramType: 'apparel',
  },
  {
    id: 'merchandise',
    number: '07',
    name: 'Merchandise',
    category: 'apparel-merch',
    categoryLabel: 'Apparel & Merch',
    shortDesc:
      'Mug keramik, tote bag kanvas, stiker die-cut, lanyard, tumbler, dan paket suvenir perusahaan siap kirim.',
    fullDesc:
      'Perlengkapan branding dan suvenir acara yang dikurasi rapi dalam satu tempat. Cocok untuk kit onboarding karyawan baru, goodie bag seminar, maupun merchandise penjualan brand Anda.',
    materials: ['Kanvas & Blacu Tebal', 'Keramik & Stainless Tumbler', 'Vinyl & Stiker Chromo', 'Tali Lanyard Tissue'],
    finishing: ['Cetak UV Flatbed', 'Sublimasi Tahan Cuci', 'Die-Cut / Kiss-Cut Stiker', 'Paket Gift Box Custom'],
    turnaround: '3–6 hari kerja',
    minOrder: '12 unit / paket',
    ctaLabel: 'Pesan Merchandise',
    diagramType: 'merch',
  },
  {
    id: 'custom',
    number: '08',
    name: 'Custom',
    category: '3d-custom',
    categoryLabel: '3D & Custom',
    shortDesc:
      'Punya kebutuhan cetak atau fabrikasi di luar daftar standar? Diskusikan ide Anda dan kami bantu pilih bahan serta teknik terbaik.',
    fullDesc:
      'Setiap proyek unik membutuhkan pendekatan khusus. Mulai dari kemasan kotak produk skala kecil, papan nama akrilik laser, undangan khusus, hingga instalasi display pameran, tim kami membantu merumuskan material, ukuran, dan metode produksi paling efisien.',
    materials: ['Akrilik Bening & Warna', 'Kayu / MDF Laser', 'Kertas Fancy Tekstur', 'Kombinasi Multi-Material'],
    finishing: ['Laser Engraving & Cutting', 'UV Print Permukaan Datar', 'Custom Die-Cut Kemasan', 'Perakitan Workshop'],
    turnaround: 'Disesuaikan ruang lingkup',
    minOrder: 'Konsultasi proyek',
    ctaLabel: 'Diskusikan Proyek Custom',
    featured: true,
    diagramType: 'custom',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Kirim File & Ide',
    description: 'Unggah spesifikasi, file siap cetak (PDF/AI/STL), atau sekadar sketsa kasar konsep Anda.',
    detail: 'Tim pra-cetak memeriksa resolusi, bleed, dan kesiapan material.',
  },
  {
    number: '02',
    title: 'Proof & Konfirmasi',
    description: 'Anda meninjau proof digital atau uji warna, rincian bahan, serta estimasi biaya sebelum naik produksi.',
    detail: 'Tidak ada proses cetak yang berjalan sebelum spesifikasi disetujui.',
  },
  {
    number: '03',
    title: 'Produksi Terkontrol',
    description: 'Proses cetak, pemotongan, jilid, atau fabrikasi 3D dijalankan dengan kalibrasi warna dan pengecekan fisik.',
    detail: 'Setiap batch diperiksa ketepatan ukuran dan kerapian finishing.',
  },
  {
    number: '04',
    title: 'Ambil atau Kirim',
    description: 'Pesanan dikemas aman menggunakan pelindung kardus/tabung dan siap diambil atau dikirim ke lokasi Anda.',
    detail: 'Mendukung pengiriman dalam kota maupun ekspedisi seluruh Indonesia.',
  },
];

export const QUALITY_HIGHLIGHTS = [
  {
    metric: 'Kalibrasi CMYK',
    title: 'Konsistensi warna terjaga',
    description: 'Profil warna dikalibrasi rutin agar hasil cetak mendekati desain di layar maupun cetakan ulang berikutnya.',
  },
  {
    metric: 'Pra-Cetak Teliti',
    title: 'Pemeriksaan file sebelum cetak',
    description: 'Setiap file dicek margin potong, ketajaman gambar, dan kesesuaian material untuk mencegah kesalahan produksi.',
  },
  {
    metric: 'Satu Atap',
    title: 'Dari kertas hingga maket 3D',
    description: 'Tidak perlu berpindah vendor untuk menggabungkan brosur, display pameran, kaos tim, dan miniatur produk.',
  },
];
