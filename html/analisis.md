# Analisis jauhariandev.my.id

Tanggal pemeriksaan: 25 Desember 2026 (UTC).
Metode: Playwright headless; desktop 1440×1000 dan mobile 390×844. Audit berbasis DOM terender, interaksi menu dan pagination, respons HTTP, aset, serta kode formulir yang dikirim server. Tidak ada pesan yang dikirim.

## Cakupan dan hasil penyimpanan

Enam URL publik ditemukan dari navigasi dan seluruh tautan internal yang terjangkau. Semua mengembalikan HTTP 200. Work memiliki tiga keadaan pagination pada URL yang sama, sehingga disimpan menjadi tiga HTML terpisah. Total: delapan HTML, 43 gambar konten unik, satu favicon, satu CSS, 12 font, dan dua screenshot. Seluruh 57 aset sumber berhasil diunduh; total aset sumber 4,311,697 byte. Script archive-viewer.js adalah tambahan lokal.

| URL | File | Konten yang diperiksa |
| --- | --- | --- |
| / | index.html | Hero, tiga featured projects, CTA menuju Work dan Contact |
| /about | about.html | Profil, tiga pengalaman, sertifikasi, buku, keahlian dan pendidikan |
| /work | work.html, work-page-2.html, work-page-3.html | Semua 15 proyek, dengan pembagian 6 / 6 / 3 |
| /wordpress-themes | wordpress-themes.html | Seluruh 12 tema dan tautan afiliasi |
| /services | services.html | Seluruh 12 layanan dan tautan WhatsApp sesuai layanan |
| /contact | contact.html | Empat input wajib, WhatsApp, email, lokasi dan kebijakan respons |

Batas cakupan: “seluruh halaman” berarti seluruh halaman publik yang ditemukan melalui tautan internal dan pagination. Tidak ada akses admin, halaman privat, daftar file server, atau URL tersembunyi yang tidak ditautkan. Sitemap tidak tersedia untuk memverifikasi URL yang tidak ditautkan. Situs eksternal dari kartu proyek, media sosial dan afiliasi tidak dicerminkan atau diaudit menyeluruh.

## Temuan prioritas

### 1. About mengalami overflow horizontal pada mobile — prioritas tinggi

Pada viewport 390 px, documentElement.scrollWidth adalah 430 px. H2 “Professional Trajectory” memiliki lebar sekitar 405.55 px dan batas kanan 429.55 px; kelasnya memuat text-4xl dan shrink-0. Halaman lain yang diperiksa memiliki scrollWidth 390 px pada viewport yang sama.
Saran: izinkan judul membungkus, hapus shrink-0 pada layar kecil atau gunakan text-3xl md:text-4xl dan min-w-0; tumpuk garis dekoratif bila perlu. Bukti: screenshots/about-mobile.png.

### 2. Judul dan deskripsi SEO identik pada semua URL — prioritas tinggi

Semua enam halaman memakai title “Jauharian's Portfolio” dan description “Portfolio of Septian Jauhariansyah - Full Stack Developer & Associate Data Scientist”. Canonical dan og:title tidak ditemukan pada DOM yang diperiksa.
Saran: beri metadata spesifik untuk tiap halaman, canonical, serta Open Graph/Twitter metadata dengan gambar berbagi yang sesuai. Ini rekomendasi implementasi; audit ini tidak mengukur posisi mesin pencari.

### 3. Sitemap tidak tersedia — prioritas menengah

GET https://jauhariandev.my.id/sitemap.xml menghasilkan HTTP 404. robots.txt menghasilkan HTTP 200 dan berisi komentar Content Signals; tidak ada daftar sitemap di respons tersebut.
Saran: tambahkan sitemap melalui fasilitas metadata Next.js, sertakan enam URL publik dan deklarasikan lokasinya pada robots.txt. Temuan ini tidak membuktikan bahwa halaman belum diindeks.

### 4. Formulir kontak bergantung pada aplikasi email — prioritas tinggi

Kode client pada /_next/static/chunks/11kh_ycuh348j.js menangani submit dengan preventDefault lalu mengubah window.location.href menjadi mailto:septian.j@gmail.com. Tidak ditemukan pengiriman melalui fetch dalam handler yang diperiksa. Karena itu klik “Send Transmission” membuka mail client; formulir sendiri tidak mengonfirmasi bahwa pesan telah terkirim. Nama, email dan pesan dimasukkan ke body tanpa encodeURIComponent untuk keseluruhan body, sedangkan subject sudah dienkode.
Saran: jika menginginkan pengiriman langsung, gunakan endpoint kontak dan tampilkan status sukses/gagal. Bila tetap menggunakan mailto, jelaskan bahwa aplikasi email akan dibuka, ubah label tombol, dan encode keseluruhan body agar karakter &, #, %, dan baris baru tidak mengubah URL. Pengiriman nyata tidak diuji.

### 5. Tombol chat tidak memiliki nama aksesibel — prioritas menengah

Setiap halaman memiliki satu button ikon tanpa teks, aria-label, maupun title. Menu utama dan tombol social sudah memiliki aria-label.
Saran: tambahkan nama seperti “Buka chat”; untuk kontrol buka/tutup tambahkan aria-expanded dan aria-controls sesuai keadaan. Audit ini bukan pemeriksaan aksesibilitas WCAG lengkap.

### 6. Ukuran beberapa gambar berlebihan untuk tempat tampilnya — prioritas menengah

Logo berukuran 2048×2048, 184,248 byte, sementara elemen header memakai atribut ukuran 40×40. Hero 4032×2764, 847,818 byte. Favicon 2048×2048, 224,549 byte.
Saran: hasilkan logo dan favicon berukuran sesuai kebutuhan; gunakan gambar responsif (srcset/sizes) untuk hero dan foto profil. Semua gambar teramati memiliki alt dan berhasil didekode setelah lazy loading dipicu. Tidak ditemukan srcset pada inventaris gambar enam halaman utama.

### 7. Heading beberapa halaman melompati H2 — prioritas menengah

About memakai H3 “Vital Statistics” segera setelah H1. Kartu pada Work, WordPress Themes dan Services juga mulai dari H3 setelah H1 tanpa H2 untuk kelompok kartu.
Saran: sesuaikan heading dengan struktur informasi, misalnya H2 untuk judul kartu atau tambahkan H2 bagi kelompok. Ukuran visual tetap bisa dipertahankan dengan CSS.

### 8. Label tautan proyek belum membedakan repositori dan demo — prioritas rendah

“Launch Site” digunakan juga untuk tautan GitHub seperti us-iran-conflict-analysis dan ab-test-project. Pada homepage, “Explore Case” langsung membuka website proyek eksternal, bukan studi kasus di dalam portofolio.
Saran: gunakan “View Repository”, “Live Demo”, atau “Read Case Study” sesuai tujuan. Tambahkan halaman studi kasus dengan peran, masalah, solusi dan hasil yang dapat diverifikasi.

### 9. Tautan Barokah Dunia memakai HTTP — prioritas menengah

Tautan yang dipublikasikan di Home dan Work adalah http://barokahdunia.com/. Audit ini tidak menguji apakah target mendukung HTTPS atau mengalihkan HTTP.
Saran: periksa target; gunakan HTTPS jika tersedia.

### 10. Kejelasan katalog tema dan layanan dapat ditingkatkan — rekomendasi konten

Seluruh 12 “View Theme” mengarah ke member.kentooz.com/aff/go/alchemista27 dengan ID produk berbeda. Sebaiknya jelaskan peran pemilik portofolio terhadap tema tersebut dan hubungan afiliasinya agar pengunjung memahami tujuan tautan. Pada Services, foto “Book Cover” dan “Business Cards” memakai URL Unsplash yang sama; pilih visual yang mewakili setiap layanan. Tambahkan ruang lingkup, perkiraan proses, atau contoh hasil untuk membantu calon klien.

### 11. Font khusus belum diterapkan pada halaman About — prioritas menengah

Pada halaman About asli, computed font-family untuk body dan H1 adalah system sans-serif, bukan Cormorant Garamond/Inter. CSS mendefinisikan --font-h1 dan --font-body dengan var(--font-cormorant-garamond) dan var(--font-inter) pada scope theme, tetapi computed --font-h1 dan --font-body pada body kosong, sementara kedua variabel font sumber tersedia pada body.
Saran: definisikan alias --font-h1 dan --font-body pada elemen/scope yang memiliki variabel font sumber agar resolusi custom property valid; verifikasi ulang computed style dan pemakaian font setelah perubahan. Font sumber tetap disimpan dalam arsip. Temuan ini berasal dari halaman asli, bukan akibat penyimpanan lokal.

## Hal yang sudah berfungsi

- Semua enam URL utama mengembalikan HTTP 200.
- Seluruh halaman mempunyai satu H1.
- Seluruh gambar konten yang ditemukan mempunyai alt dan akhirnya termuat.
- Menu mobile berhasil dibuka dan tautan About berhasil dinavigasi.
- Pagination Work dapat membuka semua 15 proyek.
- Field form mempunyai label terkait dan atribut required; email memakai type=email.
- CTA utama mengarah ke halaman tujuan yang sesuai; tautan layanan memuat nama layanan dalam pesan WhatsApp.
- Tidak ada error atau warning console pada pengambilan yang diperiksa. Ini tidak menjamin seluruh keadaan aplikasi bebas error.

## Catatan salinan lokal

HTML adalah snapshot DOM setelah JavaScript situs terender dan lazy loading dipicu. Referensi gambar, CSS, font dan tautan internal telah dialihkan ke file lokal. Script Next.js dan analytics tidak disertakan dalam salinan tampilan agar hidrasi tidak mereset pagination atau memerlukan server asli. Menu mobile, social links, dan pagination diberi pendukung lokal sederhana. Tombol chat pada salinan mengarah ke halaman Contact website asli; form lokal tidak mengirim pesan dan memberi keterangan bahwa ini arsip statis. Aplikasi asli dan kode project tidak diubah.

Sebagian gambar Unsplash disimpan dengan nama .jpg namun server mengirim image/webp melalui auto=format; konten biner asli dipertahankan dan MIME tercatat di manifest.json. Browser yang diuji dapat membacanya. Tidak ada konversi atau kompresi ulang gambar.

Metrik navigasi di audit.json adalah pengamatan sesi tunggal dengan cache dan kondisi jaringan sesi ini; bukan Lighthouse, Core Web Vitals lapangan, atau hasil benchmark yang dapat digeneralisasi. Form tidak dikirim, API chat tidak diuji, dan tautan eksternal tidak dinyatakan berfungsi tanpa pemeriksaan target.

## Verifikasi akhir arsip

Semua delapan HTML dibuka melalui file:// dengan koneksi browser dibuat offline. Semua 54 kemunculan gambar pada delapan halaman berhasil dimuat (43 gambar konten unik; favicon terpisah). Tidak ada resource tampilan yang mengarah ke HTTP/HTTPS, tidak ada request gagal, dan tidak ada pageerror pada pemeriksaan akhir. Tautan pagination ke bagian 2 dan 3 serta menu mobile ke About berhasil diuji. Preload font dihapus dari HTML arsip agar tidak menimbulkan CORS pada file://; file font dan referensi CSS tetap disimpan. Detail hasil pemeriksaan ada di manifest.json.
