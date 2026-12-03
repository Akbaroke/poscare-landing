import { SITE, SPACARE_PRICING } from './site';

/** Questions shown on the page, in FAQPage structured data, and in llms.txt. Facts only. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Apa itu PosCare?',
    a: 'Platform operasional bisnis dengan aplikasi khusus per industri: SpaCare untuk spa, SportCare untuk sport center, dan solusi lain yang segera hadir.',
  },
  {
    q: 'Solusi apa yang sudah bisa dipakai?',
    a: 'SpaCare di spa.poscare.id/landing dan SportCare di sport.poscare.id. FoodCare, PharmaCare, LaundryCare, dan RetailCare segera hadir.',
  },
  {
    q: 'Berapa biayanya?',
    a: `SpaCare mulai ${SPACARE_PRICING.fromMonthly} per bulan. Paket SportCare tertera di sport.poscare.id.`,
  },
  {
    q: 'Apakah bisa dicoba gratis?',
    a: `Bisa. SpaCare bisa dicoba ${SPACARE_PRICING.trialDays} hari tanpa bayar di awal. SportCare juga punya masa coba untuk venue baru.`,
  },
  {
    q: 'Perlu install aplikasi?',
    a: 'Tidak wajib. Buka dari browser di HP, tablet, atau laptop, lalu pasang ke layar utama HP bila mau.',
  },
  {
    q: 'Bagaimana pembayaran QRIS bekerja?',
    a: 'QRIS tampil saat checkout dan statusnya tercatat otomatis. Saldo QRIS bisa ditarik ke rekening bank atau dompet digital.',
  },
  {
    q: 'Apakah PosCare sebuah bank?',
    a: 'Bukan. PosCare adalah software operasional bisnis. QRIS diproses lewat mitra penyedia jasa pembayaran berizin.',
  },
  {
    q: 'Bisnis saya belum ada solusinya?',
    a: `Ceritakan cara kerja usaha Anda lewat WhatsApp ${SITE.whatsappDisplay}. Solusi berikutnya kami bangun dari kebutuhan nyata.`,
  },
];
