<p align="center">
  <img src="src/lib/assets/brand/poscare-logo.png" alt="PosCare" height="72" />
</p>

<p align="center"><strong>Business Operations Platform</strong><br />Kelola bisnis lebih mudah dalam satu platform.</p>

<p align="center"><a href="https://poscare.id">poscare.id</a></p>

---

## Apa itu PosCare?

PosCare adalah **platform operasional bisnis** yang membantu pemilik usaha menjalankan bisnisnya
dengan lebih sederhana, rapi, dan terhubung, langsung dari HP.

PosCare bukan sekadar aplikasi kasir. Kasir hanyalah satu bagian. PosCare menghubungkan seluruh
alur kerja bisnis menjadi satu:

```
Pelanggan → Produk / Layanan → Transaksi → Pembayaran → Laporan
```

Setiap jenis bisnis bekerja dengan cara yang berbeda. Karena itu PosCare tidak membuat satu aplikasi
yang dipaksakan untuk semua. PosCare adalah **platform induk**: fondasi teknologinya sama, lalu di
atasnya dibangun solusi khusus untuk setiap industri.

```
                         POSCARE
              Business Operations Platform
                            │
      ┌──────────────┬──────┴───────┬──────────────┐
   SpaCare      LaundryCare      SportCare      RetailCare
```

## Tujuan PosCare

Banyak UMKM menjalankan bisnis dengan alat yang terpisah-pisah: kasir di satu aplikasi, data
pelanggan di Excel, catatan di WhatsApp, pembayaran dicek terpisah, dan laporan dibuat manual.
Untuk tahu kondisi bisnis hari ini saja, owner harus membuka banyak tempat.

Di sisi lain, software bisnis yang ada sering kali **terlalu sederhana** (hanya mencatat penjualan)
atau **terlalu rumit** (fitur banyak, sulit dipelajari).

PosCare ingin berada di tengah: **cukup lengkap untuk menjalankan bisnis, tetap sederhana dipakai
setiap hari.** Tujuannya:

1. **Satu alur kerja.** Data pelanggan, transaksi, pembayaran, dan laporan saling terhubung, tanpa
   pindah-pindah aplikasi.
2. **Sesuai industri.** Software mengikuti cara bisnis benar-benar bekerja, bukan bisnis yang
   dipaksa mengikuti software.
3. **Mobile-first.** Owner bisa menjalankan kasir, mencatat pelanggan, dan memantau pendapatan dari
   HP.
4. **Pembayaran jadi bagian dari alur.** QRIS tampil saat checkout, status pembayaran tercatat
   otomatis, dan langsung masuk ke laporan.
5. **Membantu digitalisasi UMKM Indonesia** dengan bahasa yang sederhana dan langkah yang singkat.

### Prinsip produk

**Simple · Focused · Industry-specific · Mobile-first · Useful**

Bukan membuat fitur sebanyak mungkin, tetapi fitur yang memang dibutuhkan bisnis tersebut.

## Keluarga produk

| Produk          | Untuk                                               | Status       | Tautan                                                   |
| --------------- | --------------------------------------------------- | ------------ | -------------------------------------------------------- |
| **SpaCare**     | Baby spa, mom spa, spa dewasa, dan bisnis treatment | Tersedia     | [spa.poscare.id/landing](https://spa.poscare.id/landing) |
| **SportCare**   | Sport center: booking lapangan, jadwal, dan kasir   | Tersedia     | [sport.poscare.id](https://sport.poscare.id)             |
| **LaundryCare** | Bisnis laundry                                      | Segera hadir | –                                                        |
| **RetailCare**  | Bisnis retail                                       | Segera hadir | –                                                        |

Semua produk _Powered by PosCare_: memakai fondasi yang sama (pelanggan, transaksi, pembayaran,
operasional, laporan), dengan alur dan fitur yang disesuaikan untuk industrinya.

### SpaCare, implementasi pertama

SpaCare adalah contoh nyata filosofi PosCare. Alurnya mengikuti cara kerja bisnis spa:

```
Pelanggan → Treatment → Catatan & SOAP → Kasir → QRIS → Laporan
```

Fiturnya antara lain data pelanggan dewasa dan anak, catatan treatment dengan format SOAP, layanan
dan produk beserta stok, kasir dengan cash dan QRIS, laporan harian sampai bulanan, serta katalog
layanan dan reservasi online. Mulai Rp29.000 per bulan, dengan coba gratis 3 hari.

### SportCare, untuk sport center

SportCare membawa fondasi yang sama ke booking lapangan:

```
Link venue → Pilih jam → Bayar DP QRIS → Terkonfirmasi → Check-in → Laporan
```

Pelanggan booking sendiri dari halaman venue tanpa membuat akun dan membayar DP lewat QRIS. Owner
mendapat jadwal tanpa bentrok, WhatsApp otomatis (konfirmasi, link bayar DP, pengingat), kasir, dan
laporan okupansi. Untuk futsal, mini soccer, padel, badminton, basket, tenis, voli, pickleball, dan
tenis meja. Paket dan coba gratis tertera di sport.poscare.id.

## Yang bukan PosCare

- PosCare **bukan** bank, payment gateway, atau lembaga keuangan. Pembayaran QRIS diproses melalui
  mitra penyedia jasa pembayaran berizin.
- PosCare **bukan** layanan kesehatan. Catatan treatment dan SOAP di SpaCare adalah catatan layanan,
  bukan rekam medis.

## Perusahaan

PosCare dikelola oleh **PT Akbar Teknologi Utama**, Bekasi, Indonesia.

- WhatsApp: [0851-4490-9320](https://wa.me/6285144909320)
- Email: [support@poscare.id](mailto:support@poscare.id)
- Instagram: [@poscare.id](https://www.instagram.com/poscare.id/)
- [Kebijakan Privasi](https://poscare.id/privasi) · [Syarat & Ketentuan](https://poscare.id/syarat)

---

## Tentang repo ini

Repo ini berisi situs **poscare.id**: landing page PosCare beserta halaman Kebijakan Privasi dan
Syarat & Ketentuan.

**Stack:** SvelteKit 2 (Svelte 5) dengan `adapter-static` dan **Bun**. Semua halaman di-render jadi
HTML statis saat build, jadi mesin pencari dan crawler AI membaca isi lengkap tanpa menjalankan
JavaScript. Font Geist dan ikon Phosphor di-host sendiri (tidak ada permintaan ke pihak ketiga).
Desain mengikuti skill `landing-page-design` (elayadesign), dengan efek yang diadaptasi dari
ReactBits dan Aceternity UI sebagai komponen Svelte kecil.

```bash
bun install
bun run dev        # http://localhost:5173
bun run build      # hasil statis di build/
bun run preview    # cek hasil build
bun run check      # svelte-check (TypeScript) + prettier --check
```

### SEO dan ramah AI

- Meta, Open Graph, dan canonical per halaman (`src/lib/components/Seo.svelte`).
- Data terstruktur JSON-LD: Organization, WebSite, daftar SoftwareApplication, dan FAQPage
  (`src/lib/structured.ts`).
- `/sitemap.xml`, `/robots.txt` (mengizinkan GPTBot, ClaudeBot, PerplexityBot, dan lainnya).
- `/llms.txt` dan `/llms-full.txt`: ringkasan PosCare, produk, FAQ, kontak, dan dokumen legal
  dalam teks polos, dibangun dari data yang sama dengan halaman.

<details>
<summary>Struktur dan cara mengubah konten</summary>

```
src/
  lib/data/site.ts          # kontak, perusahaan, harga SpaCare, URL produk
  lib/data/products.ts      # enam produk + status (hero, kartu, footer, llms.txt, JSON-LD)
  lib/data/faq.ts           # FAQ di halaman, JSON-LD, dan llms.txt
  lib/data/testimonials.ts  # testimoni asli (bagian testimoni tersembunyi selama kosong)
  lib/data/legal/           # isi Kebijakan Privasi & Syarat & Ketentuan
  lib/assets/               # logo produk dan screenshot SportCare
  lib/components/sections/  # satu komponen per bagian landing
  lib/actions/              # efek: reveal, spotlight, tilt, magnet, scroll
  routes/                   # /, /privasi, /syarat, sitemap.xml, llms.txt, llms-full.txt
```

- **Produk baru rilis:** di `src/lib/data/products.ts` ubah `status` menjadi `'available'`, isi
  `href` subdomainnya, `features`, dan `offer`. Semua bagian halaman ikut berubah.
- **Testimoni:** tambahkan ke `src/lib/data/testimonials.ts` hanya kutipan asli dari owner yang
  sudah memberi izin. Bagian testimoni muncul otomatis begitu daftarnya berisi.
- **Dokumen legal berubah:** perbarui isi di `src/lib/data/legal/` dan naikkan
  `LEGAL_EFFECTIVE_DATE`. Disarankan ditinjau konsultan hukum sebelum dipakai resmi.

</details>

### Deploy

Situs di-deploy ke **Cloudflare Pages** dari branch `main`: setiap push ke `main` otomatis
ter-deploy.

- Build command `bun install && bun run build`, output directory `build`.
- Cloudflare Pages memakai Bun otomatis bila ada `bun.lock`; versinya bisa dikunci lewat variabel
  `BUN_VERSION` (mis. `1.4.4`). Node 22 dari `.node-version`.
- Custom domain `poscare.id`. Header keamanan dan cache aset ada di `static/_headers`.
