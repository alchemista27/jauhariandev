# Jauhariandev Portfolio

Situs portofolio Septian Jauhariansyah, Full Stack Developer dan Associate Data Scientist. Situs ini menampilkan profil, karya, tema WordPress, layanan, dan cara menghubungi untuk keperluan proyek.

## Fitur

- Halaman profil, portofolio dengan tiga halaman karya, tema WordPress, dan daftar layanan.
- Formulir kontak yang menyiapkan pesan WhatsApp berdasarkan nama, email, subjek, dan pesan pengunjung.
- Tautan konsultasi layanan melalui WhatsApp dan tampilan responsif.

Formulir kontak memerlukan JavaScript dan membuka WhatsApp dengan pesan yang sudah diisi; pengunjung tetap harus mengirimnya sendiri. Isi formulir disertakan dalam URL WhatsApp, jadi hindari informasi sensitif.

## Teknologi

- Nuxt 4, Vue, dan TypeScript
- Nuxt UI dan Tailwind CSS
- Font Inter Variable dan Poppins dari Fontsource
- Playwright untuk pengujian end-to-end

## Struktur proyek

```text
app/
  assets/css/      Gaya aplikasi
  components/      Komponen antarmuka
  data/            Data karya, layanan, dan tema
  layouts/         Tata letak halaman
  pages/           Halaman dan rute situs
public/            Gambar, aset statis, dan aturan redirect
html/              Arsip situs statis
tests/e2e/         Pengujian end-to-end
nuxt.config.ts     Konfigurasi Nuxt dan rute prerender
vercel.json        Konfigurasi Vercel dan redirect
```

## Menjalankan secara lokal

Gunakan Node.js `^22.22.3`, `^24.15.0`, atau `>=26.0.0`, lalu jalankan dari direktori proyek:

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh server. Untuk menjalankan pengujian end-to-end:

```sh
npx playwright install chromium
npm run test:e2e
```

## Build dan deployment

```sh
npm run build      # Build aplikasi server
npm run preview    # Pratinjau build
npm run generate   # Hasilkan situs statis di .output/public/
```

Untuk Vercel, impor direktori root sebagai proyek **Nuxt**; `vercel.json` menyediakan preset dan redirect URL `.html`. Untuk hosting statis, deploy isi `.output/public/` setelah menjalankan `npm run generate`. Aturan `public/_redirects` kompatibel dengan Netlify; host lain mungkin memerlukan konfigurasi redirect tersendiri.

## Kontak

WhatsApp: [0811-7871-1709](https://wa.me/6281178711709).
