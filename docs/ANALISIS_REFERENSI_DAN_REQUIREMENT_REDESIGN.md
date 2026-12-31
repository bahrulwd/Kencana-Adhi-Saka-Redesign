# 🏗️ Analisis 3 Referensi HTML, Blueprint Redesign, & Checklist Requirement Aset — CV. Kencana Adhi Saka

Dokumen ini membedah secara teknis kode HTML, sistem CSS/komponen *card*, animasi *scroll*, serta arsitektur **aset 3D** dari 3 file referensi utama (**Gapura® Bali**, **Titian Safa**, dan **Loudcloth**), lalu memetakannya langsung ke konten **CV. Kencana Adhi Saka** beserta daftar **requirement aset** yang perlu disiapkan sebelum proses pembuatan redesign HTML dimulai.

---

## 1. Bedah Teknis 3 File Referensi HTML

Ketiga referensi berbagi standar *engineering* frontend yang sangat tinggi (tipografi ekspresif, grid editorial presisi, *progressive enhancement*, dan *scroll choreography* berbasis GSAP + ScrollTrigger + Lenis), namun masing-masing memiliki kekuatan khas:

| Aspek | 1. **Loudcloth** (`82 KB`) | 2. **Titian Safa** (`2.95 MB`) | 3. **Gapura® Bali** (`986 KB`) |
| :--- | :--- | :--- | :--- |
| **Karakter Utama** | **Base Layout & Card Grammar** (Playful, modular, bersih) | **Luxury Editorial + Interactive 3D `<model-viewer>`** (Paling dekat dengan warna Kencana!) | **Architectural Storytelling + 3D WebGL Canvas** (Puitis, sinematik, kaya interaksi) |
| **Tipografi** | `Instrument Sans` (Display & Body) + `Playwrite US Trad` (Aksen tanda tangan/highlight) | `Instrument Sans` + `Playwrite US Trad` (dengan stabilo highlight `--marker`) | `Host Grotesk` (Giant wordmark & editorial tight tracking `-0.058em`) |
| **Palet Warna** | Putih bersih (`#ffffff`), Hitam (`#121212`), 5 warna plate cerah | Warm Cream (`#f8f0e4`), Deep Maroon (`#4a1220` / `#8c2438`), Emas (`#f3cf7a`) — **sangat cocok dengan brand Kencana (`#662323`)!** | Warm Sand (`#f2ede3`), Dark Forest (`#1e3a2f`), Lime Accent (`#d7f25c`) |
| **Engine Animasi** | GSAP 3.13 + ScrollTrigger + SplitText + Lenis 1.3.4 | GSAP + ScrollTrigger + CSS `clip-path: shape(...)` + `<model-viewer>` | GSAP + ScrollTrigger + WebGL `<canvas>` |
| **Sistem 3D** | Tidak ada (fokus pada *clip-path* & *floating collage*) | **Google `<model-viewer>` (`.glb` / glTF 2.0)** dengan 8 model 3D, *poster fallback* PNG/WebP, rotasi otomatis saat *scroll*, dan *drag-to-rotate* | **WebGL `<canvas>`** (3D Candi Bentar `#gerbang` + kanvas peta wilayah `#wl-kanvas`) |

---

## 2. Bedah Komponen Card & Mekanisme 3D (Yang Disukai untuk Redesign)

### A. 6 Pola Card Unggulan dari Ketiga Referensi

1. **Sticky Stacking Folder Cards + Concave Cut-Out (`.folder` + `.potong` — dari *Loudcloth* & *Titian Safa*)**
   - **Cara kerja:** Beberapa kartu ditumpuk dengan `position: sticky` dan `top` bertingkat (`--i * --tab-h`). Setiap kartu punya **tab judul di pojok atas** (`.folder__tab`) dengan sudut cekung halus (*concave fillet* memakai `radial-gradient`).
   - **Upgrade Titian Safa (Mirador Cut-out):** Foto proyek/layanan memenuhi seluruh area kartu, lalu ringkasan spesifikasi (mis. Lokasi, Produk, Kapasitas, Tombol CTA) duduk di dalam **kotak potong sudut cekung** (`.potong` + `.fil-tl` & `.fil-br`) di pojok kiri bawah! Saat kartu berikutnya naik, kartu di bawah sedikit menggelap (`--dim`).
2. **Arched 5-Card Interactive Plates (`.plates` + `.plate__card` — dari *Loudcloth* & *Titian Safa*)**
   - **Cara kerja:** 5 kartu vertikal disusun melengkung membentuk *arch* (`--arch`) dengan ujung atas berlekuk seperti *folder tab* (`clip-path: shape(...)` `.tab-l` / `.tab-r`).
   - **Interaksi klik (*Titian Safa*):** Saat kartu diklik (atau tombol `+` di pojok bawah ditekan), tirai warna naik dari bawah (`clip-path: inset(100% 0 0 0)` → `inset(0)`) membuka rincian spesifikasi/tahapan di dalam kartu yang sama!
3. **Notched-Tab Highlight Card + 3D Breaking Edge (`.plan--main` + `.plan__tab` + `.tiga` — dari *Titian Safa*)**
   - **Cara kerja:** Kartu perbandingan 2 kolom (mis. *Termasuk dalam Paket* vs *Opsional/Di luar Paket*, atau *HSPD Ultra Silent* vs *Metode Konvensional*). Kartu utama memiliki **tab label menonjol di atas kiri** (`.plan__tab`), dan **objek 3D berdiri menembus batas atas kartu** (`.tiga--koper` dengan `position: absolute; z-index: 1`).
4. **Dark Luxury 3D Stage + Animated Comparison Bars (`.jarak` + `.panggung` + `.bars` — dari *Titian Safa*)**
   - **Cara kerja:** Panel gelap berbingkai (`border-radius: 40px`) dengan pola garis geometris halus & efek cahaya bergerak (*shimmer*). Sisi kiri berisi **Toggle Switch** + **Animated Progress Bars**, sementara sisi kanan adalah **Panggung 3D (`.panggung`)** yang bisa berganti model 3D secara halus (*crossfade*) saat toggle diklik!
5. **3-Column Staggered Editorial Masonry + Metric Tiles (`.gallery` + `.petak` — dari *Loudcloth* & *Titian Safa*)**
   - **Cara kerja:** 3 kolom foto dengan offset atas berbeda (`col--b` & `col--c` turun asimetris) dan rasio foto campuran (`4/5`, `4/3`, `3/4.3`), diselingi kartu angka/metrik solid (`.petak`).
6. **Horizontal Scroll-Progress Timeline (`.steps` — dari *Loudcloth* & *Titian Safa*) & Bento Metrics (`.bento` — dari *Gapura*)**
   - **Cara kerja:** Garis horizontal terisi otomatis mengikuti progres scroll (`--prog`), menyalakan titik tahap demi tahap (*Survei → Soil Test → Penawaran → Eksekusi → QA/Handover*).

---

### B. Cara Kerja Sistem Aset 3D di *Titian Safa* (Arsitektur Terbaik untuk Web Kencana)

Mengapa pendekatan **`<model-viewer>`** dari *Titian Safa* jauh lebih ideal dibanding WebGL *custom* dari nol?
1. **Instan & Ringan (Progressive Enhancement):** Setiap slot 3D (`.tiga`) menampilkan **gambar render PNG/WebP transparan** terlebih dahulu agar halaman langsung tampil cepat tanpa *blank*.
2. **Lazy-Load & Scroll-Driven Rotation:** Di desktop, saat pengguna men-scroll mendekati section, `<model-viewer>` memuat file `.glb`, lalu **memutar kamera 3D secara halus mengikuti gerakan scroll** (`data-putar`). Begitu pengguna menyentuh/menggeser model (`Geser untuk memutar`), kontrol penuh berpindah ke pengguna (`camera-controls`, `disable-zoom`, `disable-pan`).
3. **Ramah Mobile:** Di perangkat sentuh/HP, model tetap berupa gambar ringan sampai pengguna mengetuknya (`Ketuk untuk putar 3D`) sehingga hemat baterai & kuota.
4. **Mudah Di-maintain:** Cukup ganti file `.glb` + gambar *fallback* `.png/.webp` di folder `assets/3d/`, tanpa perlu menulis shader Three.js yang rumit.

---

## 3. Blueprint Adaptasi Redesign untuk CV. Kencana Adhi Saka

Menggabungkan struktur terbaik dari **Loudcloth + Titian Safa + Gapura**, berikut rancangan **10 Section Homepage** untuk **CV. Kencana Adhi Saka** (plus halaman turunan `projects.html`, `project-detail.html`, `service-detail.html`, `artikel.html`, `artikel-detail.html`):

### Sistem Desain (Evolution dari Brand Kencana)
- **Background Utama:** `#F5F0EC` (Warm Limestone Cream — mempertahankan DNA Kencana, diperhalus ala *Titian Safa*)
- **Surface Card:** `#FFFCF7` / `#EDE8E4`
- **Primary Brand:** `#662323` (Kencana Maroon) & `#4A1414` (Deep Maroon untuk panel gelap)
- **Ink / Dark:** `#1E1B1A` (Charcoal pekat)
- **Accent Engineering:** `#D9A441` (Warm Brass / Industrial Gold — untuk highlight garis, progress bar, & cahaya 3D)
- **Font:** `Host Grotesk` / `Instrument Sans` (modern architectural sans-serif)

### Pemetaan Section-by-Section (Homepage `index.html`)

| No | Section Kencana (Baru) | Inspirasi Referensi | Komponen Card & Slot 3D |
| :--- | :--- | :--- | :--- |
| **1** | **Header & Morphing Nav** | *Titian Safa* + *Gapura* | Sticky header yang *hide on scroll down / show on scroll up*, Menu (`Beranda`, `Tentang`, `Layanan`, `Proyek`, `Artikel`, `FAQ`, `Kontak`), Toggle `ID/EN`, Tombol **Download Company Profile** (buka Modal). |
| **2** | **Hero: Architectural Frame / Floating Collage** | *Titian Safa* (Framed Cut-out) atau *Loudcloth* (5-Col Collage) | Headline besar `Build Foundation of Structure and Trust`, badge `Bersertifikasi SNI • Seluruh Jawa & Bali`, kotak *cut-out* (`.potong`) berisi CTA **Konsultasi WhatsApp** & **Lihat Layanan**, plus **Slot 3D #1** (atau foto proyek *full-bleed* dengan *scroll zoom*). |
| **3** | **Tentang Kami, Legalitas, & Angka Kunci** | *Titian Safa* `#legalitas` (3 kolom: Teks — 3D — Metrik) | Kiri: Profil CV. Kencana Adhi Saka + Visi & Misi ringkas. **Tengah: Slot 3D #1 (Model Tiang Pancang / Helm & Blueprint / Struktur Pondasi 3D yang bisa diputar)**. Kanan: 3 metrik besar (mis. Tahun Pengalaman, Total Proyek Selesai, Cakupan Wilayah). |
| **4** | **Layanan Utama (Sticky Stacking Folder Cards)** | *Titian Safa* `#paket` (`.folder` + `.potong` concave cut-out) | 3–4 kartu folder bertumpuk (*Jasa Pemancangan HSPD*, *Produk Beton Precast*, *Konsultasi Teknis & Soil Test*). Foto proyek *full-bleed*, spesifikasi inti duduk di *cut-out* sudut cekung + tombol `Detail Layanan →` (`/layanan/:slug`). |
| **5** | **Keunggulan HSPD & Pendekatan B2B (Notched Comparison Cards)** | *Titian Safa* `#fasilitas` (`.plan--main` + 3D menembus kartu) | 2 Kartu: Kiri (Kartu Maroon bertab `ULTRA SILENT TECHNOLOGY` dengan **Slot 3D #2: Mesin HSPD / Hydraulic Pile Driver 3D** berdiri menembus sudut kanan atas kartu); Kanan (Kartu Cream `PENDEKATAN B2B`: Developer Properti, Kontraktor Utama, Proyek Pemerintah). |
| **6** | **Panggung 3D Interaktif: Katalog Produk Beton Precast** | *Titian Safa* `#hotel` (`.jarak` + `.panggung` + `.bars`) | Panel Gelap Maroon/Charcoal berpola grid teknik (*blueprint shimmer*). Kiri: Toggle pil (`Square Pile` / `Sheet Pile` / `Box Culvert` / `U-Ditch`) + spesifikasi teknis dalam bentuk *animated bars* (Kuat Tekan Beton K-500, Efisiensi Waktu 70%, Akurasi Dimensi). **Kanan: Panggung 3D #3–#6** yang berganti model 3D secara *live* sesuai tombol produk yang dipilih! |
| **7** | **Alur Kerja Sama (5 Kartu Interaktif Melengkung / Timeline)** | *Loudcloth* + *Titian Safa* `#itinerary` (`.plates`) & `#daftar` (`.steps`) | Pilihan A: 5 kartu `.plate__card` melengkung (`01 Konsultasi`, `02 Survei & Soil Test`, `03 Penawaran`, `04 Pemancangan`, `05 QA & Handover`) yang jika diklik tirainya naik menampilkan detail proses. Pilihan B: Horizontal *scroll-progress timeline* `.steps`. |
| **8** | **Referensi Proyek & Galeri Dokumentasi + Mitra/Klien** | *Loudcloth* `#lookbook` (3-Col Staggered Masonry) + *Gapura* Marquee | Grid kartu proyek unggulan (6 proyek terbaik → klik ke `project-detail.html` + tombol `Lihat Semua Proyek →` ke `projects.html`), diikuti **Masonry 3 Kolom** dari 13 foto galeri + **Logo Marquee 12 Partner** (`partner1.png`–`partner12.png`). |
| **9** | **FAQ (Sticky Left + Accordion)** | *Titian Safa* `#faq` | Kiri sticky: Judul + CTA Konsultasi WA. Kanan: 8 FAQ Bahasa Indonesia bersih dengan tombol bulat `+` yang berputar `45°` saat dibuka. |
| **10** | **Kontak & Footer Giant Wordmark** | *Titian Safa* `#kontak` + *Gapura* `.foot` | Form Inquiry Kencana (6 field lengkap + modal sukses) berdampingan dengan foto proyek/info kantor. Footer gelap berbingkai (`border-radius: 40px`) dengan **semua link aktif (tidak ada `#` mati)**, sosmed resmi, dan **Giant Wordmark `KENCANA®`** di bagian bawah. |

---

## 4. Checklist Requirement yang Perlu Anda Siapkan Terlebih Dahulu

Agar hasil redesign terlihat benar-benar **premium, akurat, dan bebas dummy**, berikut daftar kebutuhan (*requirements*) yang bisa Anda siapkan atau konfirmasi terlebih dahulu:

### A. Requirement Aset 3D (Format `.glb` + Poster Render `.png` Transparan)

Untuk mendapatkan efek 3D interaktif yang mulus seperti di *Titian Safa*:
- **Format File 3D:** `.glb` (glTF 2.0 binary, disarankan sudah dikompresi *Draco* atau *meshopt*).
- **Ukuran Ideal per File:** `200 KB – 1.5 MB` (maksimal `2 MB` agar cepat dimuat di browser & HP).
- **Polygon Count:** `10.000 – 50.000 triangles` (*low-to-mid poly* dengan PBR texture yang rapi: *BaseColor, Roughness, Metallic*).
- **Orientasi & Skala:** Objek berada di titik pusat `(0, 0, 0)` dengan sumbu `Y-up`, menghadap depan (`+Z`).
- **Poster Render (Fallback):** 1 gambar `.png` atau `.webp` berlatar **transparan** (ukuran ~`800x800px` atau `900x1000px`) dari sudut pandang awal tiap model 3D (untuk tampilan instan sebelum 3D selesai dimuat).

#### Daftar Model 3D yang Direkomendasikan untuk CV. Kencana Adhi Saka:

| Prioritas | Nama Model 3D | Penempatan di Website | Ide Visual Model 3D |
| :--- | :--- | :--- | :--- |
| **Wajib (Core 1)** | `hspd-machine.glb` | Section Keunggulan HSPD (menembus tepi kartu Maroon) atau Hero | Unit **Mesin Hydraulic Static Pile Driver (HSPD)** warna merah marun/kuning industri yang sedang menjepit tiang pancang beton. |
| **Wajib (Core 2)** | `square-pile.glb` | Panggung 3D Katalog Produk (Tab 1) | Potongan **Tiang Pancang Beton (Square Pile)** lengkap dengan detail sepatu pancang baja (*pile shoe*) & sambungan plat besi. |
| **Wajib (Core 3)** | `box-culvert.glb` | Panggung 3D Katalog Produk (Tab 2) | Unit **Box Culvert Precast** beton presisi dengan detail *socket/spigot joint*. |
| **Wajib (Core 4)** | `sheet-pile.glb` | Panggung 3D Katalog Produk (Tab 3) | Susunan **Corrugated Concrete Sheet Pile (CCSP)** yang saling mengunci (*interlocking*). |
| **Opsional (Bonus 5)** | `u-ditch.glb` | Panggung 3D Katalog Produk (Tab 4) | Saluran **U-Ditch Precast** lengkap dengan *cover* (penutup) beton. |
| **Opsional (Bonus 6)** | `safety-blueprint.glb` | Section Tentang Kami / Legalitas | Komposisi **Helm Proyek K3 (Maroon/Putih) + Gulungan Blueprint Pondasi**. |

> [!TIP]
> **Bagaimana cara menyiapkan file `.glb` jika belum punya?**
> 1. **Opsi 1 (Tercepat — AI 3D Generator):** Anda bisa membuat model `.glb` dalam hitungan menit menggunakan **Meshy.ai**, **Tripo3D**, atau **Rodin (Hyper3D)** dari foto/prompt produk asli Kencana, lalu ekspor sebagai `.glb`!
> 2. **Opsi 2 (Download & Kustomisasi di Blender):** Ambil base model konstruksi dari Sketchfab/CGTrader (lisensi bebas/berbayar), rapikan tekstur beton & warna marun Kencana di Blender, lalu `Export → glTF 2.0 (.glb)`.
> 3. **Opsi 3 (Placeholder 3D Prosedural / SVG Sementara):** Jika Anda ingin kita langsung mulai ngoding layout HTML-nya duluan sambil Anda menyiapkan `.glb`, saya bisa memasangkan **slot `<model-viewer>` siap pakai** + *fallback* 3D/ilustrasi sementara sehingga begitu file `.glb` Anda siap, tinggal *drop* ke folder `assets/3d/` dan langsung jalan!

---

### B. Requirement Data & Konten Bisnis (Untuk Memperbaiki Inkonsistensi Website Lama)

Mohon konfirmasi data resmi berikut agar tidak ada lagi data *dummy* atau bertabrakan:

1. **Data Kontak Resmi (Final):**
   - Nomor WhatsApp / Telepon yang ditampilkan: `+62 822-3322-2438` (tampil penuh atau disensor?).
   - Alamat Kantor / Pabrik resmi: **Sukoharjo** atau **Surakarta/Solo**? (Bisa sertakan alamat lengkap + link Google Maps akurat).
   - Username Sosial Media resmi (pastikan ejaan `kencanaadhisaka` vs `kencanaadihsaka`):
     - Instagram: `...`
     - YouTube: `...`
     - LinkedIn: `...`
2. **Angka Kredibilitas Nyata (Untuk Kartu Metrik & Bento):**
   - Tahun berdiri / pengalaman (mis. `10+ Tahun`)
   - Total proyek selesai (mis. `150+ Proyek`)
   - Total meter pancang / kapasitas produksi (jika ada)
   - Sertifikasi resmi yang dimiliki (mis. `SNI 8848`, `ISO 9001`, `K3`, dll.)
3. **Data Proyek Portofolio (Bersih & Tanpa Dummy):**
   - Apakah kita pakai **13 proyek asli** yang ada di database (dengan membersihkan teks uji coba seperti `Proyek Jembatan Solo` / `cv. adhi` / `"Edited"`), serta foto-foto proyek lokal dari `frontend/src/assets/images/projects/` dan `frontend/public/images/gallery/`?
4. **Logo 12 Partner (`partner1.png`–`partner12.png`):**
   - Konfirmasi apakah semua 12 logo di `frontend/public/images/partners/` boleh ditampilkan di section **"Dipercaya Oleh / Mitra Kami"**?
5. **Testimoni Klien (Opsional):**
   - Di referensi *Loudcloth* & *Titian Safa* ada section *Marquee Testimoni*. Apakah Anda punya 3–5 kutipan testimoni nyata dari klien/kontraktor, atau section testimoni ini kita ganti menjadi **Logo Mitra + Angka Pencapaian** saja?
6. **Cakupan Halaman & Bahasa:**
   - Nama folder baru yang diinginkan (mis. `redesign-html/` di dalam `c:\laragon\www\Kencana Compro Web\`).
   - Apakah redesign HTML ini fokus **Bahasa Indonesia dulu** (agar rapi & konsisten 100%) atau tetap **Bilingual ID / EN** penuh?
   - Halaman yang akan dibuat di folder baru:
     - `index.html` (Homepage lengkap)
     - `projects.html` (Semua Proyek + Filter)
     - `project-detail.html` (Detail Proyek)
     - `service-detail.html` (Detail Layanan)
     - `artikel.html` & `artikel-detail.html` (Blog & Artikel — dengan foto konstruksi asli & rendering HTML rapi, bukan Markdown mentah)


---

## 5. Update: Konfirmasi Engine 3D (`bob`) & Laporan Audit Visual Gambar Workspace

### A. Engine 3D Terkonfirmasi: `bob` CLI (`.pipe` → `.glb` + `.png`)
- Tool **`bob`** sudah terinstal dan aktif di mesin Anda (`bob eval --out model.glb --render preview.png`).
- **Artinya:** Seluruh aset 3D (`.glb`) beserta *poster fallback* (`.png`) untuk website redesign **CV. Kencana Adhi Saka** (Unit HSPD, Square Pile, Box Culvert, Sheet Pile, U-Ditch, Helm K3 + Blueprint) dapat langsung kita bangun secara prosedural menggunakan skrip `.pipe` di `bob` — **Anda tidak perlu menyiapkan file `.glb` secara manual!**

### B. Laporan Hasil Inspeksi Visual Gambar Lokal Workspace

| Kategori | File Lokal | Isi Visual Hasil Inspeksi | Rekomendasi Penempatan | Catatan Teknis |
| :--- | :--- | :--- | :--- | :--- |
| **Brand** | `LogoKencana.png` | Logo resmi CV. Kencana Adhi Saka | Navbar, Footer, Favicon | Siap pakai |
| **Hero / Banner** | `HeroIMG.png` | Low-angle dramatis unit HSPD merah-hitam `ADHI SAKA` + sling & tiang pancang | **Hero Utama** | Sangat sinematik |
| **Pemancangan HSPD** | `IMG4.jpeg`, `IMG3.jpeg`, `IMG5.JPG`, `IMG1.jpeg` | Unit HSPD `ADHI SAKA ULTRA SILENT`, mobilisasi truk, proyek gedung baja | **Kartu Layanan Pemancangan**, Hero Collage, & Proyek | 100% otentik Kencana |
| **Portrait Vertikal** | `IMG2.jpeg`, `gallery10.jpg`, `gallery12.jpg` | Crane boom `ADHI SAKA` vertikal (siang & senja) | **Kartu vertikal / Arched Plates / Masonry** | Sangat cocok untuk rasio `3/4` & `3/5` |
| **Konsultasi & QA** | `IMG6.png`, `gallery8.JPG` | Drone view 3 engineer inspeksi galian + Engineer berhelm Kencana memegang *Pile Driving Record* | **Layanan Konsultasi Teknis** & **Alur Kerja (QA)** | Sangat otentik |
| **Operasional Lapangan** | `gallery1`–`gallery4`, `gallery6`, `gallery7`, `gallery9`, `gallery11`, `gallery13` | Kabin operator, HSPD dekat gedung kaca, pengelasan sambungan tiang (*welding*), Drop Hammer, 2 unit HSPD | **Galeri Masonry 3 Kolom** & **Detail Proyek** | `gallery5.JPG` miring 90° (perlu rotasi); `gallery13.jpg` ter-mirror horizontal (perlu flip) |
| **Produk Precast** | `1 (2).jpg`, `1 (3).jpg` | Stockyard rapi **Square Pile & Sheet Pile** + Pabrik **Centrifugal Spinning** precast | **Layanan Produk Beton Precast** & Artikel Precast | Siap pakai (resolusi tajam) |
| **Mitra / Klien** | `partner1.png` – `partner12.png` | 12 logo perusahaan mitra/klien resmi | **Section Marquee "Dipercaya Oleh"** | Siap pakai |

### C. Daftar Gambar yang BELUM ADA di Workspace (Perlu Dicarikan di Internet)

1. ❌ **Foto Produk `Box Culvert` Precast** — belum ada foto khusus Box Culvert di workspace.
2. ❌ **Foto Produk `U-Ditch` (Saluran Drainase Beton)** — belum ada foto khusus U-Ditch di workspace.
3. ❌ **Foto Khusus `Soil Boring / Investigasi Tanah (SPT)`** — belum ada foto khusus pengeboran uji tanah (saat ini baru ada `IMG6.png` survei lapangan).
4. ❌ **1–2 Foto Cover Artikel Konstruksi / Gedung Komersial** — untuk menggantikan foto Unsplash lama bertema *coding/circuit board* di halaman `/artikel` (3 artikel lainnya sudah bisa pakai foto asli Kencana).
