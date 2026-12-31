# CV. Kencana Adhi Saka — Company Profile Website (3D Redesign)

Redesign frontend website resmi **CV. Kencana Adhi Saka** (Spesialis Jasa Pemancangan **Hydraulic Static Pile Driver / HSPD Ultra Silent** & Produk Beton Precast SNI untuk seluruh Pulau Jawa).

## Fitur Utama
- **Hero 3D Real-Time HSPD Simulation (`hero3d.js`):** Simulasi 3D *Hydraulic Static Pile Driver* menekan tiang beton *Square Pile* K-500 masuk ke dalam tanah yang tersinkronisasi 1:1 dengan scroll, lengkap dengan *displaced terrain*, *soft shadows*, *volumetric sunbeams*, partikel debu, *single-pass cinematic grade*, *Live Telemetry HUD* (`0.0 m → 18.0 m`, `0 → 120 Ton`, `Getaran 0%`), serta efek suara hidrolik opsional (Web Audio API).
- **Katalog Interaktif 3D Produk Beton Precast (`#produk-3d`):** Inspeksi 360° model 3D PBR (*Square Pile K-500*, *Box Culvert*, *Corrugated Sheet Pile*, *U-Ditch*) dengan latar pola grid arsitektural interaktif yang mengikuti kursor 1:1 dan efek riak klik.
- **Animasi Armada Proyek 2D & 3D:** Drone survei LiDAR, truk trailer pengangkut tiang pancang, konvoi kendaraan proyek di atas footer, *3D Compactor Roller* di timeline standar kualitas, serta maskot *3D Excavator* interaktif di FAQ dan form kontak.
- **Adaptive Mobile UX:** Dual-copy ringkas khusus mobile, *horizontal scroll-snap carousel* untuk kartu layanan dan proyek, serta 0 horizontal overflow di layar smartphone (`390×844`).
- **Halaman Lengkap:**
  - `index.html` — Beranda utama
  - `projects.html` — Direktori proyek dengan filter pencarian, layanan, sektor, dan tahun
  - `project-detail.html` — Studi kasus & galeri foto per proyek
  - `service-detail.html` — Detail layanan, model 3D, lingkup kerja, dan FAQ per layanan

## Cara Menjalankan Secara Lokal
Karena proyek ini menggunakan ES Modules dan memuat file `.glb` (3D), jalankan melalui local HTTP server (bukan `file://`):

```bash
# Menggunakan PHP built-in server
php -S 127.0.0.1:5175

# Atau menggunakan Python
python -m http.server 5175

# Atau menggunakan Node.js (npx)
npx serve . -l 5175
```

Lalu buka `http://127.0.0.1:5175/index.html` di browser.

## Struktur Folder
```text
redesign-html/
├── index.html
├── projects.html
├── project-detail.html
├── service-detail.html
├── docs/
│   └── ANALISIS_REFERENSI_DAN_REQUIREMENT_REDESIGN.md
└── assets/
    ├── 3d/        # Model .glb, render transparan .png, dan sumber .pipe
    ├── css/       # kencana.css (Design system Marun + Oranye & responsif mobile)
    ├── docs/      # Company-Profile-Kencana-Adhi-Saka.pdf
    ├── img/       # Dokumentasi foto proyek & armada HSPD
    ├── js/        # hero3d.js, motion.js, berkah.js, data.js
    └── partners/  # 12 logo klien & mitra strategis
```
