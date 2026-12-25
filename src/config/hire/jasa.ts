import dribbbleThumb from '../../assets/hire/dribbble-thumb.png';
import gunakaThumb from '../../assets/hire/gunaka-thumb.png';
import undanganThumb from '../../assets/hire/undangan-thumb.png';
import backroomThumb from '../../assets/hire/backroom-thumb.png';
import ayceThumb from '../../assets/hire/ayce-thumb.png';
import hoteelyThumb from '../../assets/hire/hoteely-thumb.png';
import type { HireContent } from './types';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../site';

// Indonesian copy for /jasa-website: fixed-price website and small web app
// projects for UMKM and small teams. Same components as /hire, different offer.
// Not linked from the main nav on purpose (shared from Threads and DMs),
// but indexable and in the sitemap.
// Prices are "mulai dari" floors; change them here only.

export const jasaId: HireContent = {
  page: 'jasa',
  testimonials: {
    eyebrow: 'Kata klien',
    title: 'Kata founder yang pernah kerja bareng saya',
    lead: 'Ulasan asli, ditulis langsung oleh mereka dalam bahasa Inggris. Klik nama atau logonya untuk cek sendiri.',
  },
  schema: { serviceType: 'Jasa pembuatan website dan aplikasi web' },
  lang: 'id',
  ogLocale: 'id_ID',
  roleLabel: 'Product Designer & Web Developer',

  meta: {
    title: 'Jasa Pembuatan Website & Aplikasi untuk Bisnis, Mulai Rp 2,5 jt · Herru Adi',
    description:
      'Jasa pembuatan website company profile, landing page, dan aplikasi web kecil untuk UMKM. Didesain dan dibangun product designer 9+ tahun. Harga jelas, DP 50%, berbasis di Bandung.',
  },
  og: {
    title: ['Bikin website.', 'Tanpa ribet.'],
    subtitle: 'Website & aplikasi untuk bisnis · Mulai Rp 2,5 jt',
    domain: 'herruadi.com/jasa-website',
  },

  contact: {
    email: CONTACT_EMAIL,
    whatsappNumber: WHATSAPP_NUMBER,
    location: 'Bandung',
  },

  ui: {
    newTab: '(buka di tab baru)',
    popular: 'Paling banyak dicari',
    from: 'mulai dari',
    perMonth: '',
    includes: 'Termasuk',
    choosePackage: 'Tanya paket ini',
    compareShow: 'Lihat perbandingan paket',
    compareHide: 'Sembunyikan perbandingan',
    stickyCta: 'Konsultasi gratis',
    email: 'Email',
  },

  hero: {
    eyebrow: 'Jasa Website & Aplikasi · Bandung, bisa remote',
    word: 'Website',
    headline: 'Jasa pembuatan website dan aplikasi untuk bisnis kamu, dari desain sampai online.',
    sub: 'Satu orang yang sama mendesain dan membangun, jadi hasilnya rapi, cepat, dan gampang dipakai pelanggan kamu. Harga jelas sejak awal, mulai Rp 2,5 jt.',
    primaryCta: 'Konsultasi gratis →',
    secondaryCta: 'Lihat portfolio',
    proof: 'Product designer 9+ tahun · SaaS, fintech, F&B, hotel',
    modelNote: 'Harga per proyek, DP 50% di awal. Bukan template, didesain khusus untuk bisnis kamu.',
    keywords: [
      'Company Profile',
      'Landing Page',
      'Toko Online',
      'Sistem Booking',
      'Dashboard',
      'Tracker Pembayaran',
      'Redesign Website',
      'Mobile Friendly',
    ],
    display: { lines: ['BIKIN WEBSITE.', 'TANPA RIBET.'], fit: 6.0 },
  },

  audience: {
    eyebrow: 'Untuk siapa',
    title: 'Untuk bisnis yang mau terlihat serius dan kerja lebih rapi',
    items: [
      {
        title: 'Belum punya website',
        body: 'UMKM, jasa, atau brand yang butuh website company profile atau landing page supaya gampang ditemukan dan dipercaya calon pelanggan.',
      },
      {
        title: 'Operasional masih manual',
        body: 'Masih pakai catatan, Excel, atau chat WhatsApp untuk booking, pesanan, atau pembayaran vendor? Bisa dibuatkan sistem kecil yang pas dengan cara kerja kamu.',
      },
      {
        title: 'Website lama tidak menghasilkan',
        body: 'Website sudah ada tapi lambat, berantakan di HP, atau tidak ada yang menghubungi. Kita rapikan dan bangun ulang.',
      },
    ],
    photoAlt: 'Herru Adi, product designer dan web developer berbasis di Bandung',
    captionName: 'Herru Adi',
    captionRole: 'Product Designer & Web Developer · Bandung',
  },

  pricing: {
    eyebrow: 'Paket & harga',
    title: 'Harga jelas dari awal',
    lead: 'Harga final menyesuaikan jumlah halaman dan fitur. Kamu dapat penawaran tertulis sebelum bayar apa pun.',
    packages: [
      {
        id: 'website-bisnis',
        name: 'Website Bisnis',
        priceLabel: 'Rp 2,5 jt',
        priceFrom: 2_500_000,
        currency: 'IDR',
        hours: '1 sampai 5 halaman · ±1 sampai 2 minggu',
        forWhom: 'Company profile atau landing page untuk UMKM, jasa, dan brand yang mau tampil profesional.',
        includes: [
          'Desain custom, bukan template',
          'Tampilan rapi di HP dan laptop',
          'Tombol WhatsApp dan form kontak',
          'SEO dasar dan terhubung ke Google',
          'Bantuan setup domain dan hosting',
        ],
      },
      {
        id: 'sistem-kecil',
        name: 'Aplikasi Bisnis',
        priceLabel: 'Rp 7,5 jt',
        priceFrom: 7_500_000,
        currency: 'IDR',
        hours: 'Aplikasi web · ±3 sampai 6 minggu',
        forWhom: 'Sistem kecil untuk operasional: booking, katalog dan pesanan, tracker pembayaran, atau dashboard sederhana.',
        includes: [
          'Diskusi alur kerja bisnis kamu dulu',
          'Desain dan pembangunan aplikasi web',
          'Login admin dan kelola data sendiri',
          'Bisa dipakai di HP',
          'Panduan pemakaian dan serah terima',
        ],
        popular: true,
      },
      {
        id: 'redesign',
        name: 'Redesign Website',
        priceLabel: 'Rp 4 jt',
        priceFrom: 4_000_000,
        currency: 'IDR',
        hours: 'Website yang sudah ada · ±2 sampai 3 minggu',
        forWhom: 'Untuk website lama yang lambat, berantakan di HP, atau tidak menghasilkan pesanan.',
        includes: [
          'Audit singkat website lama',
          'Desain ulang tampilan dan alur',
          'Dibangun ulang lebih cepat dan ringan',
          'Konten lama dipindahkan',
        ],
      },
    ],
    freelance: {
      title: 'Kebutuhan lain',
      body: 'Butuh sesuatu di luar paket? Contoh: desain aplikasi mobile, undangan online, atau halaman promo. Ceritakan dulu, kita hitung bareng.',
      cta: 'Diskusikan kebutuhan',
    },
    custom: {
      title: 'Perawatan bulanan',
      body: 'Setelah online, bisa lanjut perawatan: update konten, perbaikan kecil, dan cek rutin supaya website tetap jalan.',
      cta: 'Tanya perawatan bulanan',
    },
    commonTitle: 'Berlaku di semua paket',
    common: [
      'Penawaran tertulis sebelum mulai',
      'DP 50% di awal, pelunasan saat serah terima',
      '2 putaran revisi termasuk',
      'Update progres rutin lewat WhatsApp',
      'File, kode, dan akun jadi milik kamu setelah lunas',
      'Garansi perbaikan bug 14 hari setelah online',
    ],
    notes: [
      'Harga belum termasuk domain dan hosting (biasanya ratusan ribu per tahun). Saya bantu pilih dan setup.',
      'Revisi di luar 2 putaran atau tambahan fitur di tengah jalan dihitung terpisah dan disepakati dulu.',
    ],
  },

  compare: {
    title: 'Perbandingan 3 paket',
    rows: [
      { label: 'Harga', values: ['Mulai Rp 2,5 jt', 'Mulai Rp 7,5 jt', 'Mulai Rp 4 jt'] },
      { label: 'Waktu pengerjaan', values: ['±1 sampai 2 minggu', '±3 sampai 6 minggu', '±2 sampai 3 minggu'] },
      { label: 'Cocok untuk', values: ['Tampil profesional dan mudah dihubungi', 'Merapikan operasional bisnis', 'Website lama yang tidak menghasilkan'] },
      { label: 'Kelola data sendiri', values: ['Tidak perlu', 'Ya, lewat halaman admin', 'Sesuai website lama'] },
      { label: 'Revisi', values: ['2 putaran', '2 putaran', '2 putaran'] },
    ],
  },

  versus: {
    eyebrow: 'Kenapa langsung dengan saya',
    title: 'Bedanya dengan jasa website template',
    outsourcingHeading: 'Jasa website template',
    directHeading: 'Langsung dengan saya',
    rows: [
      { label: 'Desain', outsourcing: 'Template yang dipakai banyak bisnis lain', direct: 'Didesain khusus untuk bisnis dan pelanggan kamu' },
      { label: 'Yang mengerjakan', outsourcing: 'Sering dioper ke orang berbeda', direct: 'Satu orang dari desain sampai online' },
      { label: 'Fokus', outsourcing: 'Asal jadi dan tampil', direct: 'Pelanggan gampang paham dan cepat menghubungi kamu' },
      { label: 'Harga', outsourcing: 'Murah di awal, biaya tambahan muncul belakangan', direct: 'Penawaran tertulis di awal, tanpa biaya tersembunyi' },
      { label: 'Kepemilikan', outsourcing: 'Kadang akun dan file dipegang vendor', direct: 'File, kode, dan akun jadi milik kamu' },
      {
        label: 'Kapasitas',
        outsourcing: 'Bisa ambil banyak proyek sekaligus',
        direct: 'Terbatas, maksimal 2 proyek berjalan bersamaan supaya hasilnya tetap fokus',
      },
    ],
    cta: 'Konsultasi gratis →',
  },

  proof: {
    eyebrow: 'Pengalaman',
    title: 'Dikerjakan product designer, bukan cuma tukang bikin web',
    lead: 'Sebelum membuat website untuk bisnis, saya 9+ tahun mendesain produk digital untuk SaaS, fintech, F&B, dan hotel di Indonesia, Brunei, Singapura, UK, US, dan Arab Saudi. Pengalaman itu yang saya bawa: tampilan yang gampang dipakai, bukan cuma cantik.',
    stats: [
      { value: '9+', label: 'tahun mendesain produk digital' },
      { value: '6', label: 'negara asal klien' },
    ],
    portfolioTitle: 'Contoh kerjaan',
    portfolio: [
      {
        kind: 'external',
        title: 'Gunaka',
        descriptor: 'Aplikasi SPP dan data siswa untuk sekolah',
        href: 'https://gunaka.work-adivian.workers.dev/login',
        ctaId: 'portfolio-gunaka',
        thumb: gunakaThumb,
        thumbAlt: 'Tampilan aplikasi Gunaka untuk administrasi sekolah',
        badge: 'Produk sendiri',
      },
      {
        kind: 'external',
        title: 'Undangan pernikahan online',
        descriptor: 'Website undangan, dibangun dari desain ilustrator',
        href: 'https://fadilla-nabila.vercel.app/',
        ctaId: 'portfolio-undangan',
        thumb: undanganThumb,
        thumbAlt: 'Tampilan undangan pernikahan online di layar HP',
        badge: 'Pengembangan web',
      },
      {
        kind: 'external',
        title: 'Backroom',
        descriptor: 'Dashboard admin untuk toko online',
        href: 'https://backroom-demo.work-adivian.workers.dev/dashboard',
        ctaId: 'portfolio-backroom',
        thumb: backroomThumb,
        thumbAlt: 'Dashboard admin toko Backroom',
        badge: 'Desain + kode',
      },
      {
        kind: 'external',
        title: 'AYCE',
        descriptor: 'Sistem kasir dan operasional restoran · Brunei',
        href: 'https://ayce.app/',
        ctaId: 'portfolio-ayce',
        thumb: ayceThumb,
        thumbAlt: 'Tampilan sistem operasional restoran AYCE',
      },
      {
        kind: 'external',
        title: 'Hoteely',
        descriptor: 'Sistem manajemen hotel dan villa',
        href: 'https://dribbble.com/shots/27216081-Hoteely-Comprehensive-Property-Management-System-PMS-SaaS',
        ctaId: 'portfolio-hoteely',
        thumb: hoteelyThumb,
        thumbAlt: 'Tampilan sistem manajemen hotel Hoteely',
      },
      {
        kind: 'external',
        title: 'Dribbble',
        descriptor: 'Lihat desain lainnya di Dribbble',
        href: 'https://dribbble.com/herruadi',
        ctaId: 'portfolio-dribbble',
        thumb: dribbbleThumb,
        thumbAlt: 'Shot Dribbble bertuliskan "Your data is complex. Your UI doesn\'t have to be."',
      },
    ],
    experienceTitle: 'Latar belakang',
    experience: [
      { name: 'AYCE', meta: 'Sistem F&B, Brunei', body: 'Merancang sistem operasional restoran dari ide sampai uji coba. Pilot dengan restoran di Brunei.' },
      { name: 'Innoark', meta: 'Singapura', body: 'Aplikasi web untuk monitoring proses manufaktur, termasuk design system.' },
      { name: 'Glovory / Hoteely', meta: 'Hotel dan EdTech', body: 'Sistem manajemen hotel dan aplikasi sekolah.' },
      { name: 'PT Sarana Pembayaran Syariah', meta: 'Product Design Lead', body: 'Produk fintech dengan alur verifikasi pengguna.' },
      { name: 'Purwadhika dan training korporat', meta: 'Pengajar UI/UX', body: 'Mengajar UI/UX di Purwadhika, dan training untuk BRI, Yamaha, dan Massindo.' },
    ],
    cta: 'Konsultasi gratis →',
  },

  process: {
    eyebrow: 'Cara kerja',
    title: 'Dari ngobrol sampai online, 4 langkah',
    steps: [
      { title: 'Konsultasi gratis', body: 'Ceritakan bisnis dan kebutuhan kamu lewat WhatsApp atau form. Nggak perlu brief lengkap.' },
      { title: 'Penawaran tertulis', body: 'Kamu dapat rincian fitur, harga, dan jadwal. Kalau cocok, DP 50% dan kita mulai.' },
      { title: 'Desain lalu dibangun', body: 'Kamu lihat desainnya dulu dan kasih masukan, baru saya bangun. Progres rutin dikabari.' },
      { title: 'Online dan serah terima', body: 'Website atau aplikasi online, pelunasan, lalu semua file dan akun diserahkan ke kamu.' },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Pertanyaan yang sering ditanyakan',
    items: [
      {
        question: 'Berapa biaya pembuatan website company profile?',
        answer:
          'Mulai Rp 2,5 jt untuk 1 sampai 5 halaman, sudah termasuk desain custom, tampilan HP, tombol WhatsApp, dan SEO dasar. Harga final tergantung jumlah halaman dan fitur, dan kamu dapat penawaran tertulis dulu.',
      },
      {
        question: 'Berapa lama pembuatannya?',
        answer:
          'Website bisnis sekitar 1 sampai 2 minggu, redesign 2 sampai 3 minggu, aplikasi bisnis 3 sampai 6 minggu. Tergantung juga seberapa cepat materi (teks, foto, logo) dikirim.',
      },
      {
        question: 'Apakah sudah termasuk domain dan hosting?',
        answer:
          'Belum, karena itu dibayar langsung atas nama kamu supaya akunnya milik kamu. Biayanya biasanya ratusan ribu per tahun. Saya bantu pilih dan setup sampai jalan.',
      },
      {
        question: 'Sistem pembayarannya bagaimana?',
        answer: 'DP 50% setelah penawaran disetujui, pelunasan 50% saat serah terima. Pembayaran via transfer bank.',
      },
      {
        question: 'Berapa kali bisa revisi?',
        answer:
          'Termasuk 2 putaran revisi. Revisi tambahan atau fitur baru di tengah jalan bisa, dihitung terpisah dan disepakati dulu.',
      },
      {
        question: 'Aplikasi bisnis itu contohnya apa saja?',
        answer:
          'Sistem booking jadwal, katalog dengan pesanan ke WhatsApp, tracker pembayaran vendor, pencatatan stok sederhana, atau dashboard laporan. Kalau masih bingung, ceritakan saja alur kerja kamu sekarang.',
      },
      {
        question: 'Bisa dikerjakan dari luar Bandung?',
        answer: 'Bisa. Semua proses jalan online lewat WhatsApp dan video call.',
      },
      {
        question: 'Kalau setelah online ada error?',
        answer:
          'Ada garansi perbaikan bug 14 hari setelah online. Setelah itu bisa lanjut perawatan bulanan kalau dibutuhkan.',
      },
    ],
    cardTitle: 'Masih ada pertanyaan?',
    cardBody: 'Chat langsung, biasanya dibalas di hari yang sama di jam kerja.',
    cardCta: 'Konsultasi gratis →',
  },

  closing: {
    // Keep this short: the closing title is one nowrap line at display size.
    title: 'Yuk ngobrol.',
    lead: 'Ceritakan bisnis kamu, nanti saya bantu tentukan mulai dari mana. Konsultasi gratis, biasanya dibalas di hari yang sama.',
    primaryCta: 'Konsultasi gratis →',
    secondaryCta: 'Kirim email',
  },

  form: {
    anchor: 'mulai',
    eyebrow: 'Konsultasi gratis',
    title: 'Ceritakan bisnis kamu',
    offers: ['Website Bisnis', 'Aplikasi Bisnis', 'Redesign Website', 'Kebutuhan lain', 'Perawatan bulanan', 'Belum yakin'],
    defaultOffer: 'Belum yakin',
    copy: {
      fromName: 'herruadi.com jasa website form',
      subjectPrefix: 'New jasa inquiry: ',
      labels: {
        name: 'Nama',
        contact: 'Kamu enaknya dihubungi lewat mana?',
        offer: 'Paket',
        message: 'Ceritakan singkat bisnis dan kebutuhan kamu',
      },
      contactPlaceholder: 'Nomor WhatsApp atau email',
      messagePlaceholder: 'Contoh: usaha katering, mau website untuk terima pesanan. Atau: butuh sistem catat pembayaran vendor.',
      errors: {
        name: 'Isi nama kamu dulu ya.',
        contact: 'Isi nomor WhatsApp atau email supaya saya bisa balas.',
        message: 'Ceritakan sedikit soal bisnis kamu ya.',
      },
      submit: 'Kirim →',
      sending: 'Mengirim…',
      footnote: 'Gratis dan tanpa kewajiban. Saya balas di hari kerja yang sama atau besoknya.',
      success: 'Sudah saya terima. Saya baca dulu, lalu balas paling lambat 1 hari kerja.',
      error: 'Ada kendala di sisi saya. Kirim email ke hello@herruadi.com atau chat WhatsApp ya.',
      errorWa: 'Chat lewat WhatsApp',
      waPrompt: 'Lebih enak lewat WhatsApp?',
      waMessage: 'Halo Herru, saya lihat halaman jasa website kamu. Saya mau konsultasi soal website/aplikasi untuk bisnis saya.',
    },
  },
};
