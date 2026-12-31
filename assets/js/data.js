/* ═══════════════════════════════════════════════════════════════
   CV. KENCANA ADHI SAKA — SHARED DATA & INTERACTION ENGINE
   Single source of truth for all HTML pages in redesign-html/
═══════════════════════════════════════════════════════════════ */

window.KENCANA_DATA = {
  contact: {
    phoneDisplay: '+62 822-3322-2438',
    phoneRaw: '6282233222438',
    email: 'kencanaadhisaka@gmail.com',
    address: 'Sukoharjo, Surakarta (Solo), Jawa Tengah',
    mapsUrl: 'https://maps.google.com/?q=Sukoharjo,Central+Java,Indonesia',
    instagram: 'https://instagram.com/kencanaadhisaka',
    youtube: 'https://youtube.com/@kencanaadhisaka',
    linkedin: 'https://linkedin.com/company/kencanaadhisaka',
    comproPdf: 'assets/docs/Company-Profile-Kencana-Adhi-Saka.pdf'
  },

  products3d: {
    'square-pile': {
      title: 'Square Pile Beton K-500',
      subtitle: 'Tiang pancang persegi ekonomis & presisi untuk fondasi komersial, industri, dan infrastruktur.',
      model: 'assets/3d/square-pile.glb',
      poster: 'assets/3d/square-pile.png',
      orbit: '-28deg 78deg 105%',
      bars: [
        { label: 'Kuat Tekan Beton (Grade SNI)', val: 'K-500', pct: 95 },
        { label: 'Variasi Dimensi Penampang', val: '20–50 cm', pct: 88 },
        { label: 'Kecepatan Pemancangan', val: '500+ m/mgg', pct: 92 }
      ],
      serviceSlug: 'produk-beton-precast'
    },
    'box-culvert': {
      title: 'Box Culvert Precast',
      subtitle: 'Gorong-gorong kotak bertulang dengan joint presisi untuk underpass, jembatan kecil, dan drainase utama.',
      model: 'assets/3d/box-culvert.glb',
      poster: 'assets/3d/box-culvert.png',
      orbit: '-32deg 76deg 108%',
      bars: [
        { label: 'Beban Lalu Lintas (Heavy Duty)', val: 'Bina Marga', pct: 96 },
        { label: 'Hemat Waktu vs Cor di Tempat', val: '70% Cepat', pct: 84 },
        { label: 'Presisi Sambungan Socket/Spigot', val: '±2 mm', pct: 94 }
      ],
      serviceSlug: 'produk-beton-precast'
    },
    'sheet-pile': {
      title: 'Corrugated Sheet Pile (CCSP)',
      subtitle: 'Dinding penahan tanah & tebing sungai saling mengunci (interlocking) yang kuat menahan tekanan lateral.',
      model: 'assets/3d/sheet-pile.glb',
      poster: 'assets/3d/sheet-pile.png',
      orbit: '-24deg 80deg 108%',
      bars: [
        { label: 'Ketahanan Tekanan Lateral', val: 'Sangat Tinggi', pct: 95 },
        { label: 'Kerapatan Interlock', val: 'Presisi', pct: 90 },
        { label: 'Efisiensi Ruang Area Sempit', val: 'Optimal', pct: 93 }
      ],
      serviceSlug: 'produk-beton-precast'
    },
    'u-ditch': {
      title: 'U-Ditch & Heavy Cover',
      subtitle: 'Saluran drainase terbuka siap pasang dengan penutup beton presisi untuk jalan raya dan kawasan industri.',
      model: 'assets/3d/u-ditch.glb',
      poster: 'assets/3d/u-ditch.png',
      orbit: '-30deg 74deg 108%',
      bars: [
        { label: 'Standar Mutu Precast', val: 'SNI 8848', pct: 94 },
        { label: 'Kecepatan Instalasi Lapangan', val: 'Siap Pasang', pct: 91 },
        { label: 'Daya Tahan & Low Maintenance', val: '50 Tahun', pct: 96 }
      ],
      serviceSlug: 'produk-beton-precast'
    }
  },

  services: [
    {
      slug: 'jasa-pemancangan',
      tab: '01 · Jasa Pemancangan',
      title: 'Jasa Pemancangan Pancang Beton di Seluruh Pulau Jawa',
      subtitle: 'Solusi Fondasi Kuat dengan Hydraulic Static Pile Driver (HSPD) Ultra Silent',
      image: 'assets/img/hspd-proyek-gedung.jpg',
      description: 'Kencana Adhi Saka menyediakan jasa pemancangan profesional dengan teknologi terkini dan tim ahli berpengalaman. Kami telah membantu ratusan proyek konstruksi di seluruh Pulau Jawa mencapai fondasi yang kokoh dan tahan lama.',
      longDescription: 'Jasa pemancangan adalah proses memasukkan tiang pancang ke dalam tanah dengan kedalaman tertentu untuk menciptakan fondasi yang kuat bagi struktur bangunan. Kami menggunakan teknologi Hydraulic Static Pile Driver (HSPD) yang minim getaran dan kebisingan, serta opsi Diesel Hammer & Drop Hammer sesuai kondisi lahan.',
      specs: [
        { k: 'Metode Utama', v: 'HSPD Ultra Silent' },
        { k: 'Reduksi Getaran', v: 'Hingga 90%' },
        { k: 'Kedalaman Maks.', v: 'Hingga 50 m' }
      ],
      workTypes: [
        'Pemancangan dengan Hydraulic Static Pile Driver (HSPD)',
        'Pemancangan dengan Diesel Hammer',
        'Pemancangan dengan Drop Hammer',
        'Soil Analysis & Penetration Testing',
        'Load Testing & Quality Assurance'
      ],
      methods: [
        'Hydraulic Static Pile — Ramah lingkungan, bebas bising & minim getaran untuk area padat.',
        'Diesel Hammer — Metode cepat untuk kondisi lahan terbuka tertentu.',
        'Drop Hammer — Efisien untuk proyek dengan estimasi biaya lebih ekonomis.',
        'Real-time Monitoring — Pemantauan tekanan & penetrasi melalui manometer.'
      ],
      advantages: [
        'Mengurangi getaran hingga 90% — aman untuk bangunan sekitar di area perkotaan.',
        'Presisi tinggi dengan kontrol tekanan & kedalaman real-time.',
        'Tim operator & engineer bersertifikat dengan dokumentasi Pile Driving Record lengkap.'
      ],
      serviceArea: ['Jawa Tengah & DIY', 'Jawa Timur', 'Jawa Barat', 'Jabodetabek & Banten'],
      faqs: [
        { q: 'Berapa lama proses pemancangan biasanya memakan waktu?', a: 'Tergantung jumlah titik dan kedalaman. Rata-rata 100–500 meter pancang selesai dalam 2–4 minggu.' },
        { q: 'Apakah metode HSPD aman di dekat bangunan warga?', a: 'Sangat aman. Teknologi tekan hidrolik statis mereduksi getaran hingga 90% tanpa suara pukulan bising.' },
        { q: 'Berapa kedalaman maksimal yang bisa dipancang?', a: 'Hingga 50 meter tergantung jenis tiang, kapasitas alat, dan kondisi strata tanah.' }
      ]
    },
    {
      slug: 'produk-beton-precast',
      tab: '02 · Produk Beton Precast',
      title: 'Produk Beton Precast Berkualitas Premium SNI',
      subtitle: 'Pengadaan Square Pile, Sheet Pile, Box Culvert, & U-Ditch Standar Industri',
      image: 'assets/img/precast-square-sheet.jpg',
      description: 'Kencana Adhi Saka memproduksi dan menyuplai berbagai jenis beton precast bermutu tinggi untuk proyek infrastruktur, kawasan industri, dan properti komersial.',
      longDescription: 'Beton precast diproduksi di fasilitas terkontrol dengan standar mutu SNI 8848 sehingga menghasilkan dimensi presisi, kepadatan optimal, dan menghemat waktu konstruksi di lapangan hingga 70% dibanding pengecoran konvensional.',
      specs: [
        { k: 'Standar Mutu', v: 'SNI 8848 / K-500' },
        { k: 'Efisiensi Waktu', v: 'Hemat 70%' },
        { k: 'Produk Utama', v: '4+ Varian Precast' }
      ],
      workTypes: [
        'Square Pile (Tiang Pancang Persegi 20×20 hingga 50×50 cm)',
        'Spun Pile (Tiang Putar Sentrifugal)',
        'Corrugated Concrete Sheet Pile (CCSP)',
        'Box Culvert (Gorong-gorong Kotak Precast)',
        'U-Ditch & Heavy Duty Cover Slab'
      ],
      methods: [
        'Produksi Terkontrol SNI 8848 — Uji tekan kubus/silinder di setiap batch.',
        'Centrifugal Spinning & Controlled Curing — Kepadatan beton merata dan bebas keropos.',
        'Armada Pengiriman Flatbed — Pengiriman langsung aman ke lokasi proyek seluruh Pulau Jawa.'
      ],
      advantages: [
        'Kualitas terjamin dengan quality control ketat & laporan hasil uji lab.',
        'Stok ready untuk ukuran populer & menerima pesanan custom spesifikasi proyek.',
        'Efisiensi biaya tenaga kerja dan percepatan jadwal konstruksi lapangan.'
      ],
      serviceArea: ['Jawa Tengah & DIY', 'Jawa Timur', 'Jawa Barat', 'Jabodetabek & Banten'],
      faqs: [
        { q: 'Apakah bisa pesan dimensi custom sesuai gambar struktur?', a: 'Bisa. Tim engineer kami siap menyesuaikan spesifikasi tulangan dan dimensi dengan lead time 3–6 minggu.' },
        { q: 'Apakah termasuk pengiriman ke lokasi proyek?', a: 'Ya, kami menyediakan layanan pengiriman menggunakan truk flatbed khusus precast langsung ke site.' }
      ]
    },
    {
      slug: 'konsultasi-teknis',
      tab: '03 · Konsultasi Teknis',
      title: 'Konsultasi Teknis & Solusi Pondasi Profesional',
      subtitle: 'Analisis Tanah, Rekomendasi Sistem Pondasi, & Supervisi Lapangan',
      image: 'assets/img/konsultasi-lapangan.png',
      description: 'Layanan konsultasi teknis kami membantu Anda menganalisis kondisi tanah dan merumuskan sistem fondasi yang paling efisien, aman, dan sesuai anggaran proyek.',
      longDescription: 'Kami mendampingi pemilik proyek, arsitek, dan kontraktor mulai dari investigasi tanah (soil boring / SPT), studi kelayakan pondasi, perhitungan kebutuhan titik pancang, hingga supervisi pelaksanaan dan evaluasi perbaikan pondasi.',
      specs: [
        { k: 'Cakupan', v: 'Soil Test & Desain' },
        { k: 'Efisiensi Biaya', v: 'Hemat hingga 30%' },
        { k: 'Dokumentasi', v: 'Audit & PBG Ready' }
      ],
      workTypes: [
        'Site Visit & Survei Akses Mobilisasi Alat Berat',
        'Koordinasi Soil Boring & Uji SPT',
        'Rekomendasi Tipe & Kedalaman Tiang Pancang',
        'Estimasi RAB & Jadwal Eksekusi Transparan',
        'Supervisi Lapangan & Evaluasi Pondasi Existing'
      ],
      methods: [
        'Geotechnical Data Review — Evaluasi hasil SPT & muka air tanah sebelum pemilihan pile.',
        'Value Engineering — Menghindari over-design tanpa mengorbankan faktor keamanan struktur.'
      ],
      advantages: [
        'Solusi tepat guna sesuai kondisi tanah — tidak over-design atau under-design.',
        'Menghemat biaya fondasi hingga 30% melalui perencanaan matang.',
        'Konsultasi awal gratis melalui WhatsApp maupun kunjungan lokasi.'
      ],
      serviceArea: ['Jawa Tengah & DIY', 'Jawa Timur', 'Jawa Barat', 'Jabodetabek & Banten'],
      faqs: [
        { q: 'Apakah konsultasi awal dikenakan biaya?', a: 'Konsultasi awal melalui WhatsApp/telepon dan peninjauan gambar proyek sepenuhnya gratis.' },
        { q: 'Apakah wajib ada hasil soil test sebelum pemancangan?', a: 'Sangat disarankan agar kedalaman dan kapasitas daya dukung tiang dapat dihitung dengan presisi.' }
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: 'Proyek Pembangunan FK UNJAYA',
      location: 'Sleman, Yogyakarta',
      year: '2024',
      client: 'Universitas Jenderal Achmad Yani (UNJAYA)',
      serviceType: 'pemancangan',
      productType: 'square-pile',
      sector: 'komersial',
      status: 'Selesai',
      image: 'assets/img/hspd-proyek-gedung.jpg',
      description: 'Pemancangan tiang beton Square Pile dengan metode HSPD Ultra Silent untuk gedung Fakultas Kedokteran UNJAYA di kawasan kampus aktif.',
      fullDescription: 'Pekerjaan fondasi tiang pancang untuk pembangunan gedung Fakultas Kedokteran UNJAYA di Sleman, Yogyakarta. Menggunakan unit Hydraulic Static Pile Driver (HSPD) agar proses pemancangan tidak menimbulkan getaran maupun kebisingan yang mengganggu aktivitas akademik di sekitar lokasi.',
      technologies: ['Hydraulic Static Pile Driver (HSPD)', 'Square Pile K-500', 'Real-time Manometer Monitoring'],
      challenges: ['Berada di lingkungan kampus aktif yang sensitif terhadap kebisingan dan getaran.', 'Jadwal konstruksi ketat menyesuaikan tahun ajaran baru.'],
      solution: 'Mengerahkan unit HSPD Ultra Silent dengan pemantauan tekanan presisi dan manajemen logistik tiang terjadwal sehingga pekerjaan tuntas tepat waktu dengan nol keluhan lingkungan.',
      gallery: ['assets/img/hspd-proyek-gedung.jpg', 'assets/img/gallery-2.jpg', 'assets/img/gallery-8.jpg']
    },
    {
      id: 2,
      title: 'Proyek RSUD Tidar Kontrak 1',
      location: 'Magelang, Jawa Tengah',
      year: '2024',
      client: 'RSUD Tidar Magelang',
      serviceType: 'pemancangan',
      productType: 'hydraulic-static-pile',
      sector: 'pemerintahan',
      status: 'Selesai',
      image: 'assets/img/hspd-urban-lift.jpg',
      description: 'Pekerjaan pemancangan bebas getaran di lingkungan rumah sakit aktif untuk ekspansi gedung layanan kesehatan RSUD Tidar.',
      fullDescription: 'Proyek strategis pengembangan fasilitas kesehatan RSUD Tidar Magelang yang menuntut standar kebisingan dan getaran sangat ketat karena bersebelahan langsung dengan ruang rawat inap dan peralatan medis presisi.',
      technologies: ['HSPD Ultra Silent System', 'Vibration Control', 'Pile Driving Record QA'],
      challenges: ['Lokasi bersebelahan langsung dengan gedung rumah sakit yang beroperasi 24 jam.', 'Akses manuver alat berat yang terbatas di area perkotaan.'],
      solution: 'Menggunakan sistem tekan hidrolik statis tanpa impak serta penjadwalan mobilisasi tiang secara bertahap.',
      gallery: ['assets/img/hspd-urban-lift.jpg', 'assets/img/gallery-3.jpg', 'assets/img/gallery-4.jpg']
    },
    {
      id: 3,
      title: 'Proyek PT Sumber Aneka Gas',
      location: 'Tuban, Jawa Timur',
      year: '2025',
      client: 'PT Sumber Aneka Gas',
      serviceType: 'pemancangan',
      productType: 'hydraulic-static-pile',
      sector: 'industri',
      status: 'Selesai',
      image: 'assets/img/hspd-ultra-silent.jpg',
      description: 'Pemancangan tiang beton diameter 30 cm sepanjang 3.168 meter untuk instalasi fasilitas gas industri dengan standar K3 ketat.',
      fullDescription: 'Proyek PT Sumber Aneka Gas di Tuban melibatkan pemancangan tiang beton berdiameter 30 cm sepanjang 3.168 meter untuk mendukung operasional tangki dan fasilitas gas industri dengan standar keselamatan tertinggi.',
      technologies: ['Square Pile 30×30 cm', 'Hydraulic Static Pile', 'Strict K3 Industrial Compliance'],
      challenges: ['Standar keselamatan (HSE) industri gas yang sangat ketat.', 'Kebutuhan kapasitas daya dukung beban berat secara merata.'],
      solution: 'Penerapan protokol K3 menyeluruh, kalibrasi tekanan real-time, serta penyambungan las presisi di setiap titik tiang.',
      gallery: ['assets/img/hspd-ultra-silent.jpg', 'assets/img/gallery-6.jpg', 'assets/img/gallery-9.jpg']
    },
    {
      id: 4,
      title: 'Proyek Rusun Penerbad Kalibanteng',
      location: 'Semarang, Jawa Tengah',
      year: '2025',
      client: 'Penerbad Kalibanteng',
      serviceType: 'pemancangan',
      productType: 'square-pile',
      sector: 'pemerintahan',
      status: 'Selesai',
      image: 'assets/img/gallery-13.jpg',
      description: 'Pengerahan 2 unit HSPD simultan untuk percepatan fondasi rumah susun bertingkat di kawasan Kalibanteng, Semarang.',
      fullDescription: 'Pembangunan rumah susun (Rusun) Penerbad Kalibanteng Semarang dengan karakteristik tanah dataran pesisir yang memerlukan kedalaman pancang presisi serta kecepatan eksekusi tinggi.',
      technologies: ['Dual Unit HSPD', 'Square Pile Precast', 'Deep Foundation Control'],
      challenges: ['Kondisi lapisan tanah pesisir Semarang yang dalam.', 'Target penyelesaian fondasi yang dipercepat.'],
      solution: 'Mobilisasi 2 unit HSPD sekaligus dengan tim operator paralel sehingga target total meter pancang tercapai lebih cepat.',
      gallery: ['assets/img/gallery-13.jpg', 'assets/img/gallery-1.jpg', 'assets/img/gallery-7.jpg']
    },
    {
      id: 5,
      title: 'Proyek Kantor Pemda Terpadu Sragen',
      location: 'Sragen, Jawa Tengah',
      year: '2024',
      client: 'Pemerintah Kabupaten Sragen',
      serviceType: 'pemancangan',
      productType: 'square-pile',
      sector: 'pemerintahan',
      status: 'Selesai',
      image: 'assets/img/hero-hspd.png',
      description: 'Fondasi tiang pancang terpadu untuk kompleks gedung pemerintahan Kabupaten Sragen dengan standar audit konstruksi publik.',
      fullDescription: 'Pekerjaan pemancangan menyeluruh untuk gedung perkantoran Pemda Terpadu Sragen lengkap dengan dokumentasi teknis, uji kualitas, dan pengawasan engineer lapangan.',
      technologies: ['HSPD 120T', 'Square Pile K-500', 'Full Audit Documentation'],
      challenges: ['Area pekerjaan luas dengan ratusan titik pancang yang harus seragam.', 'Persyaratan dokumentasi compliance proyek pemerintah.'],
      solution: 'Pemetaan titik pancang sistematis dan pencatatan Pile Driving Record harian untuk setiap tiang.',
      gallery: ['assets/img/hero-hspd.png', 'assets/img/gallery-8.jpg', 'assets/img/hspd-mobilisasi.jpg']
    },
    {
      id: 6,
      title: 'Proyek Pabrik Keramik PT Avia Avian & Kobin',
      location: 'Jawa Tengah & Jawa Timur',
      year: '2025',
      client: 'PT Avia Avian / PT Kobin Keramik Indonesia',
      serviceType: 'produk-beton',
      productType: 'square-pile',
      sector: 'industri',
      status: 'Selesai',
      image: 'assets/img/precast-square-sheet.jpg',
      description: 'Suplai beton precast & pemancangan fondasi mesin industri berat untuk fasilitas manufaktur keramik dan cat skala besar.',
      fullDescription: 'Pengadaan tiang pancang Square Pile dan pekerjaan pemancangan fondasi struktural untuk menopang beban mesin produksi industri berat dan gudang logistik berkapasitas tinggi.',
      technologies: ['Heavy-Duty Square Pile', 'Precast Quality Control', 'Industrial Foundation'],
      challenges: ['Beban mesin industri yang sangat tinggi membutuhkan presisi daya dukung.', 'Koordinasi ketat dengan jadwal pembangunan pabrik aktif.'],
      solution: 'Kombinasi material beton precast K-500 bersertifikat SNI dan eksekusi pemancangan terukur.',
      gallery: ['assets/img/precast-square-sheet.jpg', 'assets/img/precast-factory.jpg', 'assets/img/gallery-11.jpg']
    },
    {
      id: 7,
      title: 'Proyek RS PKU Muhammadiyah Kendal',
      location: 'Kendal, Jawa Tengah',
      year: '2024',
      client: 'RS PKU Muhammadiyah Kendal',
      serviceType: 'pemancangan',
      productType: 'hydraulic-static-pile',
      sector: 'komersial',
      status: 'Selesai',
      image: 'assets/img/gallery-2.jpg',
      description: 'Pemancangan minim getaran di area layanan kesehatan aktif menggunakan Hydraulic Static Pile Driver.',
      fullDescription: 'Ekspansi bangunan RS PKU Muhammadiyah Kendal menggunakan sistem HSPD agar operasional medis tetap berjalan nyaman tanpa gangguan suara atau retakan struktur di gedung lama.',
      technologies: ['HSPD Ultra Silent', 'Square Pile Precast'],
      challenges: ['Dekat dengan fasilitas medis dan pemukiman padat.'],
      solution: 'Metode tekan statis hidrolik dengan pengawasan getaran berkala.',
      gallery: ['assets/img/gallery-2.jpg', 'assets/img/gallery-4.jpg']
    },
    {
      id: 8,
      title: 'Proyek Royal Bangun Propertindo',
      location: 'Cirebon, Jawa Barat',
      year: '2024',
      client: 'Royal Bangun Propertindo',
      serviceType: 'pemancangan',
      productType: 'square-pile',
      sector: 'real-estate',
      status: 'Selesai',
      image: 'assets/img/commercial-foundation.png',
      description: 'Solusi fondasi kawasan komersial dan hunian modern di Cirebon dengan suplai Square Pile terintegrasi.',
      fullDescription: 'Pekerjaan pemancangan dan pengadaan tiang beton untuk pengembangan properti komersial Royal Bangun Propertindo di Cirebon, Jawa Barat.',
      technologies: ['Square Pile', 'Turnkey Piling Service'],
      challenges: ['Mobilisasi lintas provinsi dengan target waktu serah terima ketat.'],
      solution: 'Penjadwalan armada flatbed terpadu dari pabrik precast langsung ke lokasi proyek.',
      gallery: ['assets/img/commercial-foundation.png', 'assets/img/hspd-mobilisasi.jpg']
    },
    {
      id: 9,
      title: 'Proyek PT. CDS BSB Semarang',
      location: 'BSB City, Semarang',
      year: '2025',
      client: 'PT. CDS',
      serviceType: 'produk-beton',
      productType: 'box-culvert',
      sector: 'infrastruktur',
      status: 'Selesai',
      image: 'assets/img/precast-box-culvert.png',
      description: 'Pengadaan produk beton precast Box Culvert & U-Ditch untuk infrastruktur drainase dan akses kawasan BSB Semarang.',
      fullDescription: 'Suplai komponen beton precast drainase (Box Culvert dan U-Ditch) berkekuatan tinggi untuk menopang beban kendaraan berat di kawasan industri dan komersial BSB Semarang.',
      technologies: ['Box Culvert SNI', 'U-Ditch Precast', 'Heavy Duty Cover'],
      challenges: ['Kebutuhan saluran air berkapasitas besar di bawah akses jalan utama.'],
      solution: 'Penggunaan Box Culvert precast dengan sambungan socket-spigot presisi yang mempercepat pemasangan di lapangan.',
      gallery: ['assets/img/precast-box-culvert.png', 'assets/img/precast-u-ditch.png']
    }
  ],

  articles: [
    {
      slug: 'cara-memilih-kontraktor-pemancangan',
      category: 'panduan',
      categoryLabel: 'Panduan',
      title: 'Cara Memilih Kontraktor Pemancangan Pancang Beton untuk Proyek Konstruksi',
      excerpt: 'Panduan lengkap memilih kontraktor pemancangan yang tepat berdasarkan pengalaman, teknologi HSPD, metodologi soil test, dan transparansi biaya.',
      author: 'Tim Engineer Kencana Adhi Saka',
      date: '28 Apr 2026',
      readTime: '8 menit baca',
      image: 'assets/img/hspd-proyek-gedung.jpg',
      keywords: ['kontraktor pemancangan', 'pancang beton', 'fondasi', 'HSPD'],
      sections: [
        { h: 'Pentingnya Memilih Kontraktor Pemancangan yang Tepat', p: 'Pemancangan adalah tahap kritis dalam konstruksi yang menentukan ketahanan struktur bangunan dalam jangka puluhan tahun. Kesalahan memilih kontraktor dapat memicu penurunan struktur (settlement), pembengkakan biaya, hingga komplain bangunan sekitar.' },
        { h: '5 Faktor Utama dalam Seleksi Kontraktor', list: [
          'Pengalaman & Track Record: Pastikan memiliki portofolio nyata pada proyek gedung, pabrik, maupun infrastruktur publik.',
          'Teknologi & Peralatan Modern: Utamakan kontraktor yang memiliki unit Hydraulic Static Pile Driver (HSPD) untuk area perkotaan.',
          'Metodologi Kerja & Soil Test: Kontraktor profesional selalu meminta data soil boring / SPT sebelum menentukan kedalaman pancang.',
          'Transparansi Harga: Mintalah rincian penawaran per meter, biaya mobilisasi, dan pengujian beban tanpa biaya tersembunyi.',
          'Dokumentasi QA/QC: Pastikan setiap titik tiang dilengkapi Pile Driving Record untuk keperluan audit dan perizinan PBG.'
        ]},
        { h: 'Checklist Sebelum Penandatanganan Kontrak', p: 'Pastikan proposal teknis, jadwal mobilisasi, garansi struktural, spesifikasi mutu beton (mis. K-500 SNI), serta PIC lapangan telah disepakati secara tertulis.' }
      ]
    },
    {
      slug: 'keunggulan-hydraulic-static-pile-driver',
      category: 'teknis',
      categoryLabel: 'Teknis',
      title: 'Keunggulan Hydraulic Static Pile Driver (HSPD) untuk Area Padat Bangunan',
      excerpt: 'Mengapa teknologi tekan hidrolik statis menjadi standar utama pemancangan di area perkotaan, rumah sakit, dan kampus tanpa getaran.',
      author: 'Tim Engineer Kencana Adhi Saka',
      date: '27 Apr 2026',
      readTime: '10 menit baca',
      image: 'assets/img/hspd-ultra-silent.jpg',
      keywords: ['hydraulic static pile driver', 'HSPD', 'minim getaran', 'area perkotaan'],
      sections: [
        { h: 'Cara Kerja Hydraulic Static Pile Driver (HSPD)', p: 'Berbeda dengan Drop Hammer atau Diesel Hammer yang memukul tiang secara berulang, HSPD menggunakan beban counterweight dan silinder hidrolik untuk menekan tiang beton masuk ke dalam tanah secara kontinu dan senyap.' },
        { h: 'Keunggulan Utama HSPD di Lapangan', list: [
          'Reduksi Getaran hingga 90%: Aman untuk bangunan existing di kanan-kiri proyek.',
          'Zero Noise Pollution: Tidak menimbulkan kebisingan sehingga bisa beroperasi di jam kerja normal dekat rumah sakit atau kampus.',
          'Presisi Tekanan Real-Time: Kapasitas daya dukung setiap tiang langsung terbaca di manometer hidrolik.',
          'Integritas Tiang Terjaga: Tidak ada risiko pecah kepala tiang akibat pukulan hammer.'
        ]}
      ]
    },
    {
      slug: 'perbedaan-square-pile-sheet-pile-u-ditch',
      category: 'panduan',
      categoryLabel: 'Panduan',
      title: 'Perbedaan Square Pile, Sheet Pile, U-Ditch, dan Box Culvert',
      excerpt: 'Panduan teknis membedakan 4 produk beton precast utama beserta fungsi struktural dan aplikasi idealnya di proyek konstruksi.',
      author: 'Tim Engineer Kencana Adhi Saka',
      date: '26 Apr 2026',
      readTime: '12 menit baca',
      image: 'assets/img/precast-square-sheet.jpg',
      keywords: ['square pile', 'sheet pile', 'u-ditch', 'box culvert', 'beton precast'],
      sections: [
        { h: 'Mengenal 4 Komponen Beton Precast Terpopuler', p: 'Pemilihan jenis beton precast yang tepat mempercepat proyek hingga 70% sekaligus menjaga kualitas beton sesuai standar SNI.' },
        { h: 'Ringkasan Fungsi Masing-Masing Produk', list: [
          'Square Pile (Tiang Pancang Persegi): Fondasi beban vertikal yang ekonomis dan tangguh untuk gedung, pabrik, dan ruko.',
          'Corrugated Sheet Pile (CCSP): Dinding penahan tanah (retaining wall), tebing sungai, dan basement yang saling mengunci.',
          'U-Ditch Precast: Saluran drainase terbuka siap pasang untuk jalan lingkungan, perumahan, dan kawasan industri.',
          'Box Culvert: Gorong-gorong kotak berkapasitas besar yang kuat menahan beban lalu lintas berat di atasnya.'
        ]}
      ]
    },
    {
      slug: 'tips-menentukan-kebutuhan-pondasi-bangunan-komersial',
      category: 'tips',
      categoryLabel: 'Tips & Trik',
      title: 'Tips Menentukan Kebutuhan Pondasi untuk Bangunan Komersial',
      excerpt: 'Langkah praktis dari investigasi tanah (soil boring/SPT), analisis daya dukung, hingga memilih sistem fondasi dalam yang paling efisien.',
      author: 'Tim Engineer Kencana Adhi Saka',
      date: '25 Apr 2026',
      readTime: '9 menit baca',
      image: 'assets/img/soil-boring-spt.png',
      keywords: ['soil boring', 'SPT', 'pondasi komersial', 'bearing capacity'],
      sections: [
        { h: 'Mulai dari Investigasi Tanah (Soil Boring & SPT)', p: 'Sebelum memilih ukuran tiang pancang, lakukan pengujian tanah hingga mencapai lapisan tanah keras (N-SPT > 50). Data ini mencegah over-design yang memboroskan anggaran maupun under-design yang membahayakan struktur.' },
        { h: 'Kapan Harus Menggunakan Deep Foundation (Tiang Pancang)?', list: [
          'Lapisan tanah keras berada di kedalaman lebih dari 3–5 meter.',
          'Muka air tanah tinggi atau berada di wilayah dataran pesisir/sungai.',
          'Beban kolom bangunan komersial bertingkat atau mesin industri sangat besar.'
        ]}
      ]
    },
    {
      slug: 'jasa-pemancangan-jawa-tengah-hal-penting',
      category: 'industry',
      categoryLabel: 'Industry News',
      title: 'Jasa Pemancangan di Jawa Tengah: Kondisi Geologi & Best Practices',
      excerpt: 'Hal penting yang perlu diperhatikan saat merencanakan proyek pemancangan di Semarang, Solo, Sragen, Magelang, hingga Yogyakarta.',
      author: 'Tim Engineer Kencana Adhi Saka',
      date: '24 Apr 2026',
      readTime: '11 menit baca',
      image: 'assets/img/commercial-foundation.png',
      keywords: ['pemancangan jawa tengah', 'Solo', 'Semarang', 'HSPD'],
      sections: [
        { h: 'Karakteristik Tanah di Jawa Tengah', p: 'Wilayah pesisir seperti Semarang dan Kendal umumnya memiliki lapisan lempung lunak dalam dengan muka air tanah tinggi, sedangkan wilayah Solo, Sragen, dan Magelang memiliki lapisan pasir-lempung berlapis yang memerlukan pemilihan kapasitas alat pancang secara akurat.' },
        { h: 'Best Practices Eksekusi Lapangan', list: [
          'Siapkan survei akses jalan untuk truk trailer pengangkut tiang pancang dan unit HSPD.',
          'Lakukan pemetaan utilitas bawah tanah (PDAM, PLN, fiber optik) sebelum pemancangan.',
          'Pastikan dokumentasi Pile Driving Record tercatat rapi setiap hari.'
        ]}
      ]
    }
  ],

  faqs: [
    { q: 'Apa saja layanan utama CV. Kencana Adhi Saka?', a: 'Kami menyediakan tiga layanan terintegrasi: (1) Jasa Pemancangan tiang beton dengan teknologi Hydraulic Static Pile Driver (HSPD) minim getaran, (2) Pengadaan Produk Beton Precast SNI (Square Pile, Sheet Pile, Box Culvert, U-Ditch), dan (3) Konsultasi Teknis serta analisis sistem pondasi.' },
    { q: 'Apakah melayani proyek di seluruh Pulau Jawa?', a: 'Ya, armada alat berat dan logistik precast kami menjangkau seluruh wilayah Jawa Tengah, DIY, Jawa Timur, Jawa Barat, Banten, hingga Jabodetabek.' },
    { q: 'Apa keunggulan metode Hydraulic Static Pile Driver (HSPD)?', a: 'HSPD menekan tiang dengan tenaga hidrolik statis sehingga mengurangi getaran hingga 90% dan tanpa suara pukulan bising. Sangat aman untuk proyek di dekat rumah sakit, kampus, maupun kawasan padat penduduk.' },
    { q: 'Apa perbedaan Square Pile, Sheet Pile, U-Ditch, dan Box Culvert?', a: 'Square Pile digunakan untuk fondasi beban vertikal bangunan; Sheet Pile untuk dinding penahan tanah/tebing sungai; U-Ditch untuk saluran drainase terbuka; dan Box Culvert untuk gorong-gorong besar atau underpass di bawah jalan.' },
    { q: 'Apakah bisa konsultasi kebutuhan pondasi terlebih dahulu?', a: 'Tentu saja! Konsultasi awal melalui WhatsApp, telepon, maupun peninjauan gambar struktur proyek sepenuhnya gratis. Tim engineer kami siap membantu menghitung rekomendasi terbaik.' },
    { q: 'Apakah tersedia Company Profile dalam bentuk PDF?', a: 'Ya, Anda dapat mengunduhnya langsung dengan menekan tombol "Download Company Profile" di pojok kanan atas halaman ini.' },
    { q: 'Bagaimana alur kerja sama dan permintaan penawaran?', a: 'Alurnya sangat jelas: (1) Konsultasi awal & kirim data proyek/soil test, (2) Survei lokasi & akses alat, (3) Proposal penawaran transparan, (4) Mobilisasi & eksekusi pemancangan, (5) Quality Assurance & serah terima lengkap dengan Pile Driving Record.' },
    { q: 'Apakah ada jaminan kualitas hasil pekerjaan?', a: 'Ya, seluruh produk precast memenuhi standar mutu SNI dan setiap titik pemancangan tercatat kapasitas tekanannya secara real-time melalui manometer hidrolik.' }
  ]
};

/* ─── GLOBAL UI INITIALIZER ─── */
window.initKencanaCommon = function () {
  // 1. Smart transparent-over-hero / solid-below header & floating WA on scroll
  const hdr = document.querySelector('.hdr');
  const hero3d = document.getElementById('hero-3d-sec');
  const waBtn = document.querySelector('.wa-float');
  if (hdr || waBtn) {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (hdr) {
        if (hero3d) {
          const heroBottom = hero3d.getBoundingClientRect().bottom;
          const pastHero = heroBottom <= 90;
          hdr.classList.toggle('is-solid', pastHero);
          hdr.classList.toggle('is-hidden', y > 130 && y > lastY);
        } else {
          hdr.classList.toggle('is-solid', true);
          hdr.classList.toggle('is-hidden', y > 180 && y > lastY);
        }
      }
      if (waBtn) {
        waBtn.classList.toggle('is-visible', y > 320);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // 3. Download Company Profile Modal
  const modal = document.getElementById('compro-modal');
  const openers = document.querySelectorAll('[data-open-compro]');
  const closers = document.querySelectorAll('[data-close-compro]');
  openers.forEach(b => b.addEventListener('click', () => modal && modal.classList.add('is-open')));
  closers.forEach(b => b.addEventListener('click', () => modal && modal.classList.remove('is-open')));
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('is-open'); });
    const form = modal.querySelector('form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const a = document.createElement('a');
        a.href = window.KENCANA_DATA.contact.comproPdf;
        a.download = 'Company-Profile-Kencana-Adhi-Saka.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        modal.classList.remove('is-open');
        form.reset();
      });
    }
  }

  // 4. Delegate 3D mounting to motion.js if loaded, else fallback mount
  if (typeof window.initKencanaMotion === 'function') {
    window.initKencanaMotion();
  } else {
    const slots = document.querySelectorAll('.tiga[data-model]');
    slots.forEach(el => {
      if (el.dataset.mounted) return;
      el.dataset.mounted = '1';
      const mv = document.createElement('model-viewer');
      mv.setAttribute('src', el.dataset.model);
      mv.setAttribute('camera-orbit', el.dataset.orbit || '-28deg 78deg 108%');
      mv.setAttribute('camera-controls', '');
      mv.setAttribute('disable-zoom', '');
      mv.setAttribute('disable-pan', '');
      mv.setAttribute('shadow-intensity', '0.75');
      mv.setAttribute('exposure', '1.08');
      mv.addEventListener('load', () => el.classList.add('is-3d'), { once: true });
      el.appendChild(mv);
    });
  }
};
