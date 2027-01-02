import type { PortfolioItem } from "@/components/PortfolioCard";

export type ProjectCategory =
  | "Semua Proyek"
  | "Landing Page"
  | "Company Profile"
  | "Web App / SaaS"
  | "Aplikasi Mobile";

// Seluruh master data proyek portofolio
export const allPortfolioProjects: PortfolioItem[] = [
  {
    id: "porto-lp-1",
    category: "Landing Page",
    categoryLabel: "Landing Page",
    title: "Konsep High-Converting Landing Page",
    description:
      "Landing page modern dengan copywriting persuasif, hierarki visual terarah, dan CTA interaktif siap pakai untuk promosi Google & Meta Ads.",
    extraInfo: "Landing Page",
    features: [
      "Struktur formula AIDA untuk konversi tinggi",
      "Integrasi langsung ke WhatsApp & Form Lead",
      "Skor Google PageSpeed 95+ Mobile & Desktop",
      "A/B testing ready & tracking event analytics",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-compro-1",
    category: "Company Profile",
    categoryLabel: "Company Profile",
    title: "Konsep Website Company Profile Bisnis",
    description:
      "Website profil perusahaan profesional dengan tata letak elegan, profil kepemimpinan, katalog layanan terstruktur, dan optimasi kredibilitas B2B.",
    extraInfo: "Company Profile",
    features: [
      "Hero interaktif dengan pesan brand yang kuat",
      "Katalog layanan terstruktur dan elegan",
      "Form konsultasi cepat dan terintegrasi",
      "Optimasi SEO Google & kecepatan muat halaman",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-platinum-world",
    category: "Landing Page",
    categoryLabel: "Landing Page",
    title: "Platinum World — Website Wedding Organizer & Dekorasi",
    description:
      "Website elegan bernuansa hitam-emas untuk layanan wedding organizer dan dekorasi acara, dilengkapi etalase paket pernikahan, daftar layanan lengkap, dan tombol konsultasi cepat.",
    extraInfo: "Landing Page / Wedding",
    image: "/assets/portfolio/platinum-world.jpg",
    features: [
      "Tampilan luxury dark-gold dengan floating navigation pill",
      "Katalog layanan Wedding Organizer, Decoration & All-Event",
      "Pilihan paket pernikahan lengkap (Intimate, Traditional, Elegant)",
      "Tombol konsultasi & quick chat langsung terhubung ke tim",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-apel-catering",
    category: "Landing Page",
    categoryLabel: "Landing Page",
    title: "Apel Catering — Website Katalog Menu & Paket Acara",
    description:
      "Landing page hangat dan bersih untuk bisnis katering acara, menampilkan katalog menu dengan filter paket hemat hingga prasmanan serta bagian testimoni pelanggan.",
    extraInfo: "Landing Page / F&B",
    image: "/assets/portfolio/apel-catering.jpg",
    features: [
      "Katalog menu & paket katering dengan filter kategori",
      "Kartu paket harga jelas dengan tombol aksi cepat",
      "Bagian ulasan & rating kepercayaan pelanggan",
      "Integrasi pemesanan langsung ke WhatsApp admin",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-tantowi-travel",
    category: "Company Profile",
    categoryLabel: "Company Profile",
    title: "Tantowi Travel — Website Profil Layanan Wisata & Armada",
    description:
      "Website company profile jasa perjalanan wisata dan transportasi dengan informasi layanan antar-jemput, profil perusahaan, dan etalase spesifikasi armada kendaraan.",
    extraInfo: "Company Profile / Travel",
    image: "/assets/portfolio/tantowi-travel.jpg",
    features: [
      "Daftar layanan transportasi (bandara, antar-kota, rombongan)",
      "Etalase armada kendaraan beserta kapasitas penumpang",
      "Halaman profil perusahaan dan keunggulan layanan",
      "CTA pemesanan cepat langsung terhubung ke WhatsApp",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-tbt-konstruksi",
    category: "Company Profile",
    categoryLabel: "Company Profile",
    title: "Tukang Bangunan Tangerang (TBT) — PT. Kamula Nusa Unggul",
    description:
      "Website profil perusahaan jasa bangun dan renovasi rumah profesional dengan galeri dokumentasi pekerjaan terfilter, profil legalitas perusahaan, dan konsultasi proyek.",
    extraInfo: "Company Profile / Konstruksi",
    image: "/assets/portfolio/tbt-konstruksi.jpg",
    features: [
      "Profil resmi PT. Kamula Nusa Unggul & komitmen kualitas",
      "Galeri dokumentasi pekerjaan dengan filter kategori proyek",
      "Rincian bidang usaha, layanan renovasi & konstruksi",
      "Alur konsultasi estimasi biaya bangun & renovasi",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-new-life-dental",
    category: "Company Profile",
    categoryLabel: "Company Profile",
    title: "New Life Dental Care — Website Klinik Gigi Surakarta",
    description:
      "Website klinik perawatan gigi modern di Surakarta yang menampilkan daftar layanan medis dengan filter kategori, fasilitas klinik, profil klinik, dan ulasan pasien Google Maps.",
    extraInfo: "Company Profile / Healthcare",
    image: "/assets/portfolio/new-life-dental.jpg",
    features: [
      "Katalog layanan perawatan gigi interaktif dengan filter kategori",
      "Galeri fasilitas ruang perawatan & profil klinik terpercaya",
      "Tampilan ulasan pasien Google Maps dengan rating 5.0",
      "Tombol reservasi konsultasi klinik yang mudah diakses",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "porto-desa-karombo",
    category: "Web App / SaaS",
    categoryLabel: "Web App / SaaS",
    title: "Website Desa Karombo — Sistem Layanan Surat",
    description:
      "Platform digital pelayanan administrasi surat dan portal Desa Karombo. Memudahkan warga mengajukan permohonan surat keterangan secara online dengan dashboard verifikasi admin otomatis.",
    extraInfo: "Web App / Portal",
    image: "/assets/portfolio/desa-karombo.jpg",
    features: [
      "Pengajuan surat keterangan online cepat & praktis untuk warga",
      "Dashboard admin desa untuk verifikasi dan arsip dokumen terpusat",
      "Format surat resmi otomatis siap cetak dengan penomoran rapi",
      "Pelacakan status permohonan surat warga secara transparan",
    ],
    techStack: ["Laravel", "Blade", "Tailwind CSS", "MySQL"],
  },
  {
    id: "porto-lawyer-legal",
    category: "Web App / SaaS",
    categoryLabel: "Web App / SaaS",
    title: "Lawyer — Platform Konsultasi Hukum Digital & Manajemen Kasus",
    description:
      "Platform solusi hukum digital terintegrasi untuk menghubungkan klien dengan pengacara terverifikasi. Dilengkapi brankas dokumen terenkripsi, manajemen kasus hukum, dan kanal konsultasi interaktif aman.",
    extraInfo: "Web App / LegalTech",
    image: "/assets/portfolio/lawyer-platform.jpg",
    features: [
      "Konsultasi hukum digital dengan pengacara terverifikasi (Verified Lawyers)",
      "Brankas dokumen hukum terenkripsi & penyimpanan cloud fleksibel",
      "Manajemen kasus (Case Management) & penanganan aduan praktis",
      "Pembayaran aman terintegrasi (Secure Payments) & notifikasi real-time",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "porto-saas-1",
    category: "Web App / SaaS",
    categoryLabel: "Web App / SaaS",
    title: "Konsep Web App & Dashboard SaaS",
    description:
      "Aplikasi web kustom berbasis cloud dengan dashboard interaktif, analitik real-time, manajemen tim terpusat, dan otentikasi pengguna aman.",
    extraInfo: "Web App / SaaS",
    features: [
      "Dashboard metrik bisnis dan grafik real-time",
      "Manajemen hak akses role-based (RBAC)",
      "Laporan ekspor data otomatis (PDF & Excel)",
      "Arsitektur cloud skalabel & API-ready",
    ],
    techStack: ["Next.js", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "porto-mob-raevel",
    category: "Aplikasi Mobile",
    categoryLabel: "Aplikasi Mobile",
    title: "Raevel — Aplikasi Mobile Booking Hotel & Travel",
    description:
      "Aplikasi pemesanan hotel dan akomodasi liburan modern dengan sistem loyalitas poin (Raevel Points & Priority Tier), filter villa rekomendasi, serta alur reservasi interaktif.",
    extraInfo: "Aplikasi Mobile",
    image: "/assets/portfolio/raevel-mobile.png",
    features: [
      "Sistem pencarian & reservasi hotel/villa instan",
      "Program loyalitas Raevel Points & Priority Tier",
      "Manajemen booking, riwayat reservasi & tiket",
      "Pilihan tanggal & filter akomodasi interaktif",
    ],
    techStack: ["React Native", "TypeScript", "Tailwind / NativeWind", "Node.js"],
  },
  {
    id: "porto-mob-quicktopup",
    category: "Aplikasi Mobile",
    categoryLabel: "Aplikasi Mobile",
    title: "Quick TopUp — Aplikasi Top Up Game & Digital Voucher",
    description:
      "Aplikasi mobile top-up game instan dan produk digital dengan katalog game populer (Mobile Legends, Free Fire, dll), leaderboard pembelian, dan sistem checkout otomatis 24 jam.",
    extraInfo: "Aplikasi Mobile",
    image: "/assets/portfolio/quick-topup-mobile.png",
    features: [
      "Katalog game lengkap & pilihan nominal diamond instan",
      "Leaderboard Top 10 Pembeli Terbanyak real-time",
      "Sistem pembayaran otomatis & keranjang belanja cepat",
      "Riwayat transaksi dan status pesanan terupdate 24 jam",
    ],
    techStack: ["Flutter / React Native", "Node.js", "Payment Gateway API", "PostgreSQL"],
  },
  {
    id: "porto-mob-2",
    category: "Aplikasi Mobile",
    categoryLabel: "Aplikasi Mobile",
    title: "Konsep Aplikasi Manajemen Siswa & Kelas",
    description:
      "Sistem aplikasi mobile terintegrasi untuk penilaian akademik, akses materi digital offline, dan pelacakan perkembangan belajar siswa harian.",
    extraInfo: "Aplikasi Mobile",
    features: [
      "Dashboard nilai dan perkembangan siswa",
      "Fitur komunikasi guru dan wali murid",
      "Akses materi digital offline dan online",
      "Keamanan data pengguna tingkat lanjut",
    ],
    techStack: ["React Native", "Android SDK", "TypeScript"],
  },
];

// Hanya tampilkan card proyek yang sudah memiliki gambar / foto preview
export const portfolioData: PortfolioItem[] = allPortfolioProjects.filter(
  (item) => Boolean(item.image && item.image.trim().length > 0)
);
