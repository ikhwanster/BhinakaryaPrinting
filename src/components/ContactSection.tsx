import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import { PRODUCTS, SITE_CONFIG, type SocialChannel } from '../data/siteConfig';
import { EditorialReveal } from './EditorialReveal';
import { MaskedHeadline } from './MotionText';

interface ContactSectionProps {
  selectedProduct: string;
  selectionTimestamp: number;
}

interface FormValues {
  name: string;
  whatsapp: string;
  email: string;
  product: string;
  quantity: string;
  details: string;
}

interface FormErrors {
  name?: string;
  whatsapp?: string;
  email?: string;
  details?: string;
}

function SocialIcon({ id }: { id: SocialChannel['id'] }) {
  switch (id) {
    case 'instagram':
      return <Instagram className="w-4 h-4" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" aria-hidden="true" />;
    case 'tiktok':
    default:
      return <Share2 className="w-4 h-4" aria-hidden="true" />;
  }
}

export function ContactSection({
  selectedProduct,
  selectionTimestamp,
}: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    whatsapp: '',
    email: '',
    product: selectedProduct || PRODUCTS[0].name,
    quantity: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Sync product pre-selection when triggered from catalog or modal
  useEffect(() => {
    if (selectedProduct && selectionTimestamp > 0) {
      setValues((prev) => ({ ...prev, product: selectedProduct }));
      setSubmittedSummary(null);
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  }, [selectedProduct, selectionTimestamp]);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Masukkan nama lengkap Anda (minimal 2 karakter).';
    }

    const digitsOnly = values.whatsapp.replace(/[^\d]/g, '');
    if (!digitsOnly || digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.whatsapp = 'Masukkan nomor WhatsApp yang valid (9–15 digit, contoh: 0812xxxx).';
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email.trim())) {
        nextErrors.email = 'Format alamat email belum sesuai.';
      }
    }

    if (!values.details.trim() || values.details.trim().length < 10) {
      nextErrors.details =
        'Jelaskan singkat ukuran, bahan, atau tenggat waktu yang Anda butuhkan (minimal 10 karakter).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedSummary({ ...values });
  };

  const buildFormattedSummary = (data: FormValues) => {
    const lines = [
      `Halo ${SITE_CONFIG.brandName}, saya ingin meminta penawaran:`,
      `- Nama: ${data.name.trim()}`,
      `- WhatsApp: ${data.whatsapp.trim()}`,
      data.email.trim() ? `- Email: ${data.email.trim()}` : null,
      `- Layanan: ${data.product}`,
      data.quantity.trim() ? `- Ukuran / Jumlah: ${data.quantity.trim()}` : null,
      `- Detail Kebutuhan: ${data.details.trim()}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(buildFormattedSummary(submittedSummary));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSocialClick = (channel: SocialChannel, e: React.MouseEvent) => {
    if (channel.url.includes('[') || channel.url.includes('6281200000000')) {
      e.preventDefault();
      setSocialNotice(
        `Kanal ${channel.label} masih menggunakan tautan placeholder (${channel.handlePlaceholder}). Ganti di src/data/siteConfig.ts sebelum publikasi.`
      );
      setTimeout(() => setSocialNotice(null), 5000);
    }
  };

  const contactItems = [
    { key: 'wa', label: 'WhatsApp', value: SITE_CONFIG.contact.whatsappDisplay },
    { key: 'email', label: 'Email', value: SITE_CONFIG.contact.email },
    { key: 'address', label: 'Workshop', value: SITE_CONFIG.contact.workshopAddress },
    { key: 'hours', label: 'Jam Layanan', value: SITE_CONFIG.contact.operatingHours },
  ];

  return (
    <section id="kontak" className="py-16 sm:py-20 lg:py-24 border-b border-[#141311]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Info & Social Media Integration */}
          <EditorialReveal className="lg:col-span-5 space-y-10" yOffset={18}>
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                04 · Kontak &amp; Konsultasi
              </p>
              <MaskedHeadline
                as="h2"
                text="Siap cetak? Ceritakan kebutuhan Anda."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141311]"
              />
              <p className="text-base text-[#57534E] leading-relaxed">
                Isi formulir singkat di samping atau hubungi tim kami melalui kanal di bawah ini. Kami membalas dengan estimasi bahan, ukuran, dan jadwal pengerjaan.
              </p>
            </div>

            {/* Customizable Contact Details */}
            <div className="divide-y divide-[#141311]/10 border-t border-b border-[#141311]/10">
              {contactItems.map((item) => (
                <div
                  key={item.key}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-[#141311] truncate">
                      {item.value}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(item.key, item.value)}
                    aria-label={`Salin ${item.label}`}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#141311] hover:bg-[#F2F0EC] rounded-lg transition-colors duration-150 shrink-0 cursor-pointer"
                  >
                    {copiedField === item.key ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        <span className="text-[#15803D]">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Social Media Integration */}
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                Media Sosial &amp; Kanal Cepat
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SITE_CONFIG.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleSocialClick(social, e)}
                    className="group flex flex-col justify-between p-4 rounded-xl bg-white border border-[#141311]/10 hover:border-[#141311]/30 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#141311]">
                        <SocialIcon id={social.id} />
                        {social.label}
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-[#57534E] group-hover:text-[#C2185B] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 font-mono text-xs text-[#57534E] truncate">
                      {social.handlePlaceholder}
                    </p>
                  </a>
                ))}
              </div>

              {socialNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F2F0EC] border border-[#141311]/12 text-xs text-[#141311] leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-[#C2185B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{socialNotice}</span>
                </div>
              )}
            </div>
          </EditorialReveal>

          {/* Right Column: Intuitive Validated Quote Form */}
          <EditorialReveal delayMs={100} yOffset={22} className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#141311]/12 p-6 sm:p-8 lg:p-10">
              {submittedSummary ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#141311]">
                        Permintaan Penawaran Siap Dikirim
                      </h3>
                      <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                        Ringkasan spesifikasi Anda telah kami siapkan. Anda dapat menyalin rincian ini atau langsung meneruskannya ke WhatsApp tim Bhinakarya.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F2F0EC] border border-[#141311]/8 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#57534E]">Nama</span>
                      <span className="font-medium text-[#141311] text-right">
                        {submittedSummary.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#57534E]">WhatsApp</span>
                      <span className="font-mono font-medium text-[#141311] tabular-nums text-right">
                        {submittedSummary.whatsapp}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#57534E]">Layanan</span>
                      <span className="font-semibold text-[#C2185B] text-right">
                        {submittedSummary.product}
                      </span>
                    </div>
                    {submittedSummary.quantity.trim() && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#57534E]">Ukuran / Jumlah</span>
                        <span className="font-medium text-[#141311] text-right">
                          {submittedSummary.quantity}
                        </span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-[#141311]/10">
                      <p className="text-[#57534E] mb-1">Detail Kebutuhan</p>
                      <p className="text-[#141311] leading-relaxed whitespace-pre-line">
                        {submittedSummary.details}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(
                        buildFormattedSummary(submittedSummary)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Lanjutkan via WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#141311] bg-[#F2F0EC] hover:bg-[#E7E4DD] rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                          Ringkasan Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          Salin Ringkasan
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSummary(null);
                        setValues({
                          name: '',
                          whatsapp: '',
                          email: '',
                          product: PRODUCTS[0].name,
                          quantity: '',
                          details: '',
                        });
                      }}
                      className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#141311] transition-colors cursor-pointer"
                    >
                      Buat Permintaan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-[#141311]">
                      Formulir Permintaan Penawaran
                    </h3>
                    <p className="text-sm text-[#57534E]">
                      Bidang bertanda wajib diisi agar tim kami dapat menghitung estimasi dengan akurat.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Nama */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-name"
                        className="block text-sm font-medium text-[#141311]"
                      >
                        Nama Lengkap <span className="text-[#C2185B]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="quote-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="Nama atau instansi Anda"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B] ${
                          errors.name ? 'border-[#DC2626]' : 'border-[#141311]/18'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="flex items-center gap-1.5 text-xs text-[#DC2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* WhatsApp */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-wa"
                        className="block text-sm font-medium text-[#141311]"
                      >
                        Nomor WhatsApp <span className="text-[#C2185B]">*</span>
                      </label>
                      <input
                        id="quote-wa"
                        type="tel"
                        autoComplete="tel"
                        value={values.whatsapp}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, whatsapp: e.target.value }));
                          if (errors.whatsapp)
                            setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                        }}
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={errors.whatsapp ? 'error-wa' : undefined}
                        placeholder="08xx xxxx xxxx"
                        className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B] ${
                          errors.whatsapp ? 'border-[#DC2626]' : 'border-[#141311]/18'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p id="error-wa" className="flex items-center gap-1.5 text-xs text-[#DC2626]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.whatsapp}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Produk */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-product"
                        className="block text-sm font-medium text-[#141311]"
                      >
                        Layanan / Produk
                      </label>
                      <select
                        id="quote-product"
                        value={values.product}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, product: e.target.value }))
                        }
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border border-[#141311]/18 focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B]"
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.number} — {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Jumlah / Ukuran */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="quote-qty"
                        className="block text-sm font-medium text-[#141311]"
                      >
                        Estimasi Jumlah / Ukuran <span className="text-[#57534E] font-normal">(opsional)</span>
                      </label>
                      <input
                        id="quote-qty"
                        type="text"
                        value={values.quantity}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, quantity: e.target.value }))
                        }
                        placeholder="Misal: 100 pcs A4 / 1 unit skala 1:100"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border border-[#141311]/18 focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B]"
                      />
                    </div>
                  </div>

                  {/* Email (opsional) */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#141311]"
                    >
                      Email <span className="text-[#57534E] font-normal">(opsional, untuk pengiriman invoice/proof)</span>
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="nama@perusahaan.com"
                      className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#141311]/18'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="flex items-center gap-1.5 text-xs text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Detail kebutuhan */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-details"
                      className="block text-sm font-medium text-[#141311]"
                    >
                      Detail Kebutuhan <span className="text-[#C2185B]">*</span>
                    </label>
                    <textarea
                      id="quote-details"
                      rows={4}
                      value={values.details}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? 'error-details' : undefined}
                      placeholder="Ceritakan pilihan bahan, finishing, tenggat waktu, atau tautan file desain Anda..."
                      className={`w-full px-3.5 py-3 text-sm sm:text-base rounded-lg bg-[#FAFAF8] border resize-y transition-colors focus:outline-2 focus:outline-offset-0 focus:outline-[#C2185B] ${
                        errors.details ? 'border-[#DC2626]' : 'border-[#141311]/18'
                      }`}
                    />
                    {errors.details && (
                      <p id="error-details" className="flex items-center gap-1.5 text-xs text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-[#C2185B] hover:bg-[#A3134B] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2185B]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Kirim Permintaan Penawaran
                    </button>
                    <span className="text-xs text-[#57534E]">
                      Estimasi dibalas pada jam operasional.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
