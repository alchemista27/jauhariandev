# Salinan jauhariandev.my.id

Buka index.html untuk memulai. Folder ini berisi delapan HTML dari enam URL publik, termasuk tiga halaman pagination Work. Gambar/ikon (44), CSS, font (12), dan script pendukung arsip berada di assets/.

- analisis.md: laporan temuan dan rekomendasi.
- audit.json: hasil pengamatan per halaman dan pagination.
- manifest.json: URL sumber, pemetaan file, ukuran aset dan hasil verifikasi.
- screenshots/: bukti Home desktop dan About mobile.

Ini arsip tampilan statis, bukan salinan backend. Form tidak mengirim pesan; chat mengarah ke Contact situs asli. Tautan keluar tetap membutuhkan internet. Semua tautan halaman internal, gambar, CSS dan font menggunakan path relatif lokal.

Jika browser membatasi font pada file://, sajikan folder ini menggunakan server statis lokal, misalnya dari root project: python3 -m http.server 8000 --directory html. Lalu buka http://localhost:8000/. Tidak perlu memasang browser lain.

Snapshot: 25 Desember 2026 UTC, Playwright headless. Cakupan terbatas pada halaman publik yang ditemukan dari navigasi dan tautan internal; /sitemap.xml menghasilkan 404.
