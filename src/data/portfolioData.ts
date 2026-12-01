export interface PersonalTrait {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SkillItem {
  id: string;
  title: string;
  indonesianLabel: string;
  category: 'Jurnalistik' | 'Komunikasi Digital';
  summary: string;
  deliverables: string;
}

export interface PortfolioWork {
  id: string;
  category: 'News Writing' | 'Field Reporting' | 'Digital Content';
  title: string;
  kicker: string;
  year: string;
  role: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  storyContext: string;
  highlights: string[];
  sampleExcerptTitle: string;
  sampleExcerpt: string;
}

export const PROFILE_INFO = {
  fullName: 'Qisthina Jamalina Yahnah',
  shortBrand: 'Qisthina J. Yahnah',
  program: 'Public Relations and Digital Communication',
  programIndonesian: 'Humas dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  email: 'ninilbulubulu@gmail.com',
  linkedinLabel: 'Qisthina Jamalina Yahnah',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Qisthina%20Jamalina%20Yahnah',
  heroImage: '/src/assets/images/qisthina_hero_portrait_1796100480245.jpg',
  heroImageAlt: 'Potret editorial Qisthina Jamalina Yahnah membawa buku catatan pers dengan senyum ramah',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Program Studi',
    value: 'Humas & Komunikasi Digital',
    note: 'Universitas Negeri Jakarta',
  },
  {
    label: 'Fokus Utama',
    value: 'Jurnalistik & Konten',
    note: 'Berita, Liputan, Media Digital',
  },
  {
    label: 'Ritme Kerja',
    value: 'Disiplin & Tepat Tenggat',
    note: 'Rapi dari riset hingga terbit',
  },
  {
    label: 'Karakter Tim',
    value: 'Komunikatif & Humoris',
    note: 'Serius di naskah, cair di diskusi',
  },
];

export const PERSONAL_TRAITS: PersonalTrait[] = [
  {
    number: '01.',
    title: 'Disiplin',
    subtitle: 'Tepat waktu & terstruktur',
    description:
      'Bagi saya, tenggat waktu redaksi bukan sekadar pengingat kalender. Mulai dari riset awal hingga suntingan akhir selalu dijalankan teratur agar pesan tersampaikan tanpa tergesa.',
  },
  {
    number: '02.',
    title: 'Ramah',
    subtitle: 'Mudah membangun kedekatan',
    description:
      'Narasumber yang merasa nyaman akan bercerita dengan lebih jujur. Sikap hangat membantu saya membuka obrolan dengan siapa saja—dari mahasiswa baru hingga pimpinan acara.',
  },
  {
    number: '03.',
    title: 'Komunikatif',
    subtitle: 'Jelas mendengar, tepat menyampaikan',
    description:
      'Komunikasi bukan hanya pandai berbicara, tetapi juga cermat menyimak. Saya terbiasa menyaring informasi kompleks menjadi narasi yang mudah dipahami publik.',
  },
  {
    number: '04.',
    title: 'Kreatif',
    subtitle: 'Sudut pandang segar',
    description:
      'Setiap isu kampus atau kampanye digital punya celah cerita yang menarik. Saya senang meramu format tulisan dan konten visual agar tetap relevan bagi audiens muda.',
  },
  {
    number: '05.',
    title: 'Humoris',
    subtitle: 'Menjaga suasana tetap hidup',
    description:
      'Deadline boleh ketat, tapi ruang kerja tidak perlu kaku. Sedikit selera humor sehat adalah cara terbaik menjaga energi tim tetap positif di tengah revisi naskah.',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'news-writing',
    title: 'News Writing',
    indonesianLabel: 'Penulisan Berita',
    category: 'Jurnalistik',
    summary:
      'Menyusun berita langsung (straight news) dan rilis pers berstandar piramida terbalik dengan lead yang tajam, akurat, serta berimbang.',
    deliverables: 'Straight News · Siaran Pers · Lead Tajam',
  },
  {
    id: 'article-writing',
    title: 'Article Writing',
    indonesianLabel: 'Penulisan Artikel & Feature',
    category: 'Jurnalistik',
    summary:
      'Mengembangkan artikel mendalam, esai populer, dan tulisan feature yang memadukan data faktual dengan gaya bertutur yang renyah dibaca.',
    deliverables: 'Feature Humanis · Esai · Artikel Editorial',
  },
  {
    id: 'journalism',
    title: 'Journalism',
    indonesianLabel: 'Praktik Jurnalistik',
    category: 'Jurnalistik',
    summary:
      'Menerapkan prinsip verifikasi fakta, etika wawancara, penentuan sudut berita (angle), serta penyuntingan naskah sesuai kaidah bahasa jurnalistik.',
    deliverables: 'Verifikasi Fakta · Etika Pers · Penyuntingan',
  },
  {
    id: 'field-reporting',
    title: 'Field Reporting',
    indonesianLabel: 'Peliputan Lapangan',
    category: 'Jurnalistik',
    summary:
      'Turun langsung ke lokasi kegiatan, melakukan wawancara tatap muka dengan narasumber kunci, mencatat detail suasana, dan menyusun laporan cepat.',
    deliverables: 'Wawancara Langsung · Observasi · Laporan Acara',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    indonesianLabel: 'Produksi Konten Kreatif',
    category: 'Komunikasi Digital',
    summary:
      'Merancang ide konten visual dan tekstual untuk media sosial—mulai dari konsep carousel informatif, copywriting, hingga naskah video pendek.',
    deliverables: 'Kalender Konten · Copywriting · Konsep Visual',
  },
  {
    id: 'digital-communication',
    title: 'Digital Communication',
    indonesianLabel: 'Komunikasi Digital & Humas',
    category: 'Komunikasi Digital',
    summary:
      'Membangun strategi komunikasi dua arah di kanal digital agar citra pesan tersampaikan konsisten, ramah audiens, dan responsif terhadap isu terkini.',
    deliverables: 'Strategi Kanal · Manajemen Pesan · Interaksi Publik',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'news-writing-portfolio',
    category: 'News Writing',
    title: 'News Writing Portfolio',
    kicker: 'Berita Kampus & Siaran Pers',
    year: '2025 — 2026',
    role: 'Penulis Berita & Penyunting Naskah',
    summary:
      'Kumpulan naskah berita langsung, rilis pers kegiatan akademik, serta artikel feature yang ditulis dengan disiplin akurasi fakta dan struktur bahasa yang ringkas.',
    imageSrc: '/src/assets/images/work_news_writing_1796100480609.jpg',
    imageAlt: 'Meja kerja editorial dengan buku catatan jurnalis, pena perak, dan koran berita',
    storyContext:
      'Dalam setiap penugasan news writing, fokus utama saya adalah menangkap inti peristiwa dalam 30 kata pertama tanpa kehilangan konteks kemanusiaan di balik beritanya. Naskah disusun melalui riset latar belakang, verifikasi kutipan, dan pengecekan ulang kaidah PUEBI.',
    highlights: [
      'Menyusun berita straight news bertema kegiatan kemahasiswaan, seminar publik, dan dinamika kampus UNJ.',
      'Merumuskan siaran pers (press release) dengan sudut pandang yang ramah dikutip media eksternal.',
      'Menulis artikel ringan bertema literasi digital dengan sentuhan humor observasional agar dekat dengan pembaca mahasiswa.',
    ],
    sampleExcerptTitle: 'Cuplikan Gaya Penulisan Lead Berita',
    sampleExcerpt:
      '"Ruang diskusi yang biasanya sunyi mendadak riuh ketika puluhan mahasiswa Komunikasi Digital UNJ membedah pola penyebaran informasi publik di era algoritma cepat—sebuah pengingat bahwa kecepatan berita tak pernah boleh mengalahkan ketelitian verifikasi."',
  },
  {
    id: 'field-reporting-experience',
    category: 'Field Reporting',
    title: 'Field Reporting Experience',
    kicker: 'Liputan Lapangan & Wawancara',
    year: '2025 — 2026',
    role: 'Reporter Lapangan',
    summary:
      'Pengalaman meliput langsung berbagai agenda kampus dan ruang publik Jakarta—menggabungkan ketangkasan mencatat di lapangan dengan pendekatan wawancara yang ramah.',
    imageSrc: '/src/assets/images/work_field_reporting_1796100481066.jpg',
    imageAlt: 'Dokumentasi liputan lapangan dengan mikrofon wawancara dan catatan reporter di area kampus',
    storyContext:
      'Liputan lapangan melatih saya membaca situasi dengan cepat sekaligus menjaga sikap tenang dan ramah di hadapan narasumber. Persiapan daftar pertanyaan terbuka selalu dipadukan dengan kepekaan menangkap cerita tak terduga di lokasi.',
    highlights: [
      'Melakukan wawancara langsung (doorstop & terjadwal) dengan pembicara seminar, panitia acara, dan peserta di lapangan.',
      'Mengumpulkan detail observasi visual serta kutipan otentik untuk memperkaya kedalaman laporan berita.',
      'Mengirimkan ringkasan laporan lapangan secara tepat waktu agar tim redaksi dapat langsung mengolah materi tayang.',
    ],
    sampleExcerptTitle: 'Catatan Kebiasaan Liputan',
    sampleExcerpt:
      '"Selalu datang 20 menit lebih awal, siapkan tiga pertanyaan inti plus satu pertanyaan pencair suasana, dan pastikan nama serta jabatan narasumber dieja tepat sebelum mikrofon dimatikan."',
  },
  {
    id: 'digital-content-creation',
    category: 'Digital Content',
    title: 'Digital Content Creation',
    kicker: 'Strategi Visual & Storytelling Digital',
    year: '2025 — 2026',
    role: 'Kreator Konten & Strategi Komunikasi',
    summary:
      'Perancangan konten komunikasi digital yang rapi dan komunikatif: mulai dari naskah carousel edukatif, penulisan caption interaktif, hingga penjadwalan alur pesan.',
    imageSrc: '/src/assets/images/work_digital_content_1796100481765.jpg',
    imageAlt: 'Laptop dan papan konsep kreatif bernuansa putih dan dusty pink untuk produksi konten digital',
    storyContext:
      'Di ranah komunikasi digital, pesan kehumasan perlu tampil menarik tanpa terasa menggurui. Saya memadukan riset audiens, penyusunan copy yang hangat dan humoris seperlunya, serta arah visual yang bersih agar setiap unggahan mengundang dialog sehat.',
    highlights: [
      'Menyusun kalender editorial mingguan dengan pembagian pilar informasi, edukasi humas, dan konten ringan interaktif.',
      'Menulis micro-copy dan naskah slide carousel yang ringkas agar nyaman dibaca lewat layar ponsel.',
      'Merancang gaya bahasa (tone of voice) yang konsisten: ramah, informatif, dan tetap profesional.',
    ],
    sampleExcerptTitle: 'Prinsip Konten Digital',
    sampleExcerpt:
      '"Konten yang baik bukan yang paling berisik di linimasa, melainkan yang membuat pembacanya berhenti sejenak, tersenyum paham, lalu merasa pesannya memang dibuat untuk mereka."',
  },
];
