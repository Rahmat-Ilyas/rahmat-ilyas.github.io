import type { Locale } from '@/lib/i18n';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  kind: 'email' | 'linkedin' | 'github' | 'x';
}

export interface ThinkingLens {
  id: string;
  title: string;
  summary: string;
  domains: string[];
  practiceNotes: string[];
}

const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    handle: 'rahmat.ilyas142@gmail.com',
    href: 'mailto:rahmat.ilyas142@gmail.com',
    kind: 'email',
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/rahmat-ilyas',
    href: 'https://www.linkedin.com/in/rahmat-ilyas',
    kind: 'linkedin',
  },
  {
    label: 'GitHub',
    handle: 'github.com/rahmat-ilyas',
    href: 'https://github.com/rahmat-ilyas',
    kind: 'github',
  },
  {
    label: 'X',
    handle: 'x.com/rahmat_ryuu',
    href: 'https://x.com/rahmat_ryuu',
    kind: 'x',
  },
];

const profileEn = {
  name: 'Rahmat Ilyas',
  headline: 'Full Stack Developer · Systems Thinker · Cross-Disciplinary Builder',
  location: 'Makassar, South Sulawesi, Indonesia',
  coreConcept:
    'Rahmat Ilyas, full-stack developer from Makassar. Laravel and Vue.js portfolio, technology and agriculture exploration, and personal learning notes.',
  corePhilosophy:
    'Building software systems, understanding how real-world systems work, and growing across disciplines.',
  finalStatement:
    "I don't define myself only by what I do today, but also by what I learn, what I build, what I believe in, how I think, and what I strive to become.",
  introLead:
    'I am a software developer from Makassar who enjoys learning beyond code. I build web systems and explore AI, infrastructure, IoT, agriculture, and ways technology can help address practical problems.',
  identityNote:
    'My foundation is full-stack web engineering (5+ years building production systems for government, education, and SMEs), while my curiosity reaches into artificial intelligence, infrastructure, hardware telemetry, agriculture as a real-world economic system, and independent entrepreneurship.',
  vision: {
    statement:
      'To become an individual who continuously grows, combines knowledge, technology, creativity, and practical action to build meaningful things that create lasting value and positive impact.',
    statusNote:
      'Presented as an evolving direction rather than a fixed declaration—kept open to revision as perspectives and priorities mature.',
    mission: [
      'Continuously improve intellectual and professional capabilities.',
      'Use technology as a tool to solve real-world problems.',
      'Build products, systems, and initiatives with long-term value.',
      'Connect knowledge from different disciplines.',
      'Develop independence and the ability to create opportunities.',
      'Turn ideas into practical implementations.',
      'Maintain curiosity and explore beyond existing expertise.',
      'Contribute to meaningful development in society.',
    ],
  },
  threeDimensions: [
    {
      id: 'what-i-know',
      eyebrow: '01 · What I Know',
      title: 'Professional Experience',
      summary:
        'Full-stack web development grounded in PHP, Laravel, Vue.js, JavaScript, MySQL, and RESTful APIs—proven across government monitoring platforms, public education systems, academic administration, and commercial applications.',
      href: '/expertise',
      cta: 'Explore work & expertise',
    },
    {
      id: 'what-i-explore',
      eyebrow: '02 · What I Explore',
      title: 'Technology & Exploration',
      summary:
        'Ongoing learning and experimentation across AI & workflow automation, Linux & wireless networking, ESP32/IoT telemetry, agriculture from production to value chains and business models, independent entrepreneurship, and structured knowledge communication.',
      href: '/exploration',
      cta: 'Explore areas of curiosity',
    },
    {
      id: 'how-i-think',
      eyebrow: '03 · How I Think',
      title: 'Systems Thinking & Grounded Problem Solving',
      summary:
        'Understanding how elements interact within a whole system before proposing solutions—weighing operational realities, testing assumptions under actual constraints, and connecting theory with practical implementation.',
      href: '/about#how-i-think',
      cta: 'Read thinking approach',
    },
  ],
  personalOrientations: [
    'Continuous learning and self-development',
    'Independent thinking',
    'Intellectual curiosity',
    'Practical problem solving',
    'Long-term thinking',
    'Systems thinking',
    'Experimentation and exploration',
    'Building meaningful things',
    'Creating value through knowledge and action',
    'Technology as a tool for solving real-world problems',
  ],
  valuesThemes: [
    {
      title: 'Independent Thinking & Intellectual Honesty',
      description:
        'Separating verified outcomes from assumptions, acknowledging what is still being learned, and resisting exaggerated claims.',
    },
    {
      title: 'Practical Execution Over Abstract Theory',
      description:
        'Valuing how things actually work, why they break, what constraints exist in the field, and how concepts translate into working implementations.',
    },
    {
      title: 'Adaptability & Continuous Improvement',
      description:
        'Treating unsuccessful approaches, delays, and changing conditions as valid feedback rather than hiding the process.',
    },
    {
      title: 'Long-Term Perspective & Meaningful Contribution',
      description:
        'Prioritizing durable systems, real-world usefulness, and sustainable initiatives over short-lived trends.',
    },
  ],
  thinkingApproaches: [
    {
      id: 'systems-thinking',
      title: 'Systems Thinking',
      summary:
        'Understanding relationships, dependencies, bottlenecks, and feedback loops across digital and physical domains before intervening.',
      domains: [
        'Software & information systems',
        'Technology infrastructure & networking',
        'Agricultural production & value chains',
        'Business operations & economic activities',
        'Organizational processes & human contexts',
      ],
      practiceNotes: [
        'In eMonev (Afila Media Karya), consolidating reports across organizational units required mapping how unit-level data entry, reporting schedules, and database queries depended on one another.',
        'In Smart School (SPEKTRUM) and SIAMIK (IAIN Sorong), integrating APIs and academic modules meant aligning software flows with institutional administrative workflows.',
      ],
    },
    {
      id: 'problem-before-solution',
      title: 'Problem Definition Before Technical Choice',
      summary:
        'Understanding the underlying operational bottleneck, human constraint, and real objective before selecting a framework, sensor, or business tool.',
      domains: ['Information systems', 'Rural & local industries', 'Product design'],
      practiceNotes: [
        'Treating technology as an enabler rather than the starting point—especially in traditional industries like agriculture where supply chain and operational realities matter as much as software.',
      ],
    },
    {
      id: 'practical-execution',
      title: 'Practical Execution & Field Testing',
      summary:
        'Translating concepts into tangible implementations, testing ideas under realistic conditions, and observing actual behavior.',
      domains: ['Web engineering', 'Automation workflows', 'Hardware prototyping'],
      practiceNotes: [
        'Measuring database optimization results in production workloads (such as eMonev query improvements of up to 40%) rather than assuming theoretical speedups.',
      ],
    },
    {
      id: 'critical-evaluation',
      title: 'Critical Thinking & Evidence Discipline',
      summary:
        'Distinguishing verified results from hypotheses, comparing alternatives, and evaluating constraints and second-order consequences.',
      domains: ['Architecture', 'Business feasibility', 'Independent research'],
      practiceNotes: [
        'Explicitly separating established expertise, hands-on experiments, and open questions across this site.',
      ],
    },
    {
      id: 'adaptability',
      title: 'Adaptability to Real-World Constraints',
      summary:
        'Adjusting architectures, workflows, and plans when encountering resource limits, operational realities, or unexpected findings.',
      domains: ['Deployment', 'Agribusiness exploration', 'Independent building'],
      practiceNotes: [
        'Maintaining an explicit Constraints & Lessons Learned step inside every experiment log.',
      ],
    },
    {
      id: 'cross-disciplinary',
      title: 'Cross-Disciplinary Synthesis',
      summary:
        'Connecting patterns from software engineering, infrastructure, data, agriculture, economics, and communication to solve broader problems.',
      domains: ['Tech + Agriculture', 'Tech + Entrepreneurship', 'Knowledge Communication'],
      practiceNotes: [
        'Studying agriculture not only through IoT sensors, but also through production economics, post-harvest handling, market access, and sustainable business models.',
      ],
    },
  ] satisfies ThinkingLens[],
  boundaries: [
    {
      layer: 'Public Identity',
      description:
        'Professional profile, verified capabilities, documented projects, public areas of exploration, personal vision, and published writing.',
    },
    {
      layer: 'Selective Sharing',
      description:
        'Selected reflections, challenges encountered in experiments, learning progression, and evolving perspectives.',
    },
    {
      layer: 'Private Information',
      description:
        'Family matters, sensitive personal details, private routines, precise street location, and financial details remain intentionally private.',
    },
  ],
  collaborationAreas: [
    {
      title: 'Software & Information System Engineering',
      detail:
        'Full-stack web systems, Laravel/Vue.js architectures, database performance optimization, and API integrations where reliability and clarity matter.',
    },
    {
      title: 'AI & Practical Workflow Automation',
      detail:
        'Exploring how AI-assisted tooling and automation workflows (such as n8n) can streamline real operational processes.',
    },
    {
      title: 'Cross-Disciplinary Experimentation',
      detail:
        'Joint exploration across technology, hardware telemetry, agricultural ecosystems, and practical local problem solving.',
    },
    {
      title: 'Independent Research & Useful Products',
      detail:
        'Conversations and collaborations around building durable products, independent initiatives, and structured knowledge sharing.',
    },
  ],
  socialLinks,
};

const profileId: typeof profileEn = {
  name: 'Rahmat Ilyas',
  headline: 'Full Stack Developer · Pemikir Sistemik · Pembangun Lintas Disiplin',
  location: 'Makassar, Sulawesi Selatan, Indonesia',
  coreConcept:
    'Rahmat Ilyas, pengembang Full Stack dari Makassar. Portofolio Laravel dan Vue.js, eksplorasi teknologi, agrikultur, serta catatan belajar dan pemikiran.',
  corePhilosophy:
    'Membangun sistem perangkat lunak, memahami cara kerja dunia nyata, dan terus bertumbuh lintas disiplin.',
  finalStatement:
    'Saya tidak mendefinisikan diri hanya dari apa yang saya kerjakan hari ini, tetapi juga dari apa yang saya pelajari, bangun, yakini, cara saya berpikir, dan arah yang terus saya perjuangkan.',
  introLead:
    'Saya seorang pengembang perangkat lunak dari Makassar yang senang belajar hal baru. Saya bekerja dengan sistem web, sekaligus mengeksplorasi AI, infrastruktur, IoT, agrikultur, dan bagaimana teknologi bisa membantu menyelesaikan masalah nyata.',
  identityNote:
    'Fondasi profesional saya adalah rekayasa web Full Stack (pengalaman 5+ tahun membangun sistem skala produksi untuk sektor pemerintahan, pendidikan, dan UMKM), sementara rasa ingin tahu saya menjangkau kecerdasan buatan, infrastruktur, telemetri perangkat keras, agrikultur sebagai sistem ekonomi nyata, serta pembangunan usaha mandiri.',
  vision: {
    statement:
      'Menjadi pribadi yang terus bertumbuh, memadukan pengetahuan, teknologi, kreativitas, dan tindakan nyata untuk membangun hal-hal bermakna yang membawa nilai tahan lama serta dampak positif.',
    statusNote:
      'Disajikan sebagai arah yang terus berkembang, bukan deklarasi kaku—terbuka untuk diperbarui seiring matangnya perspektif dan prioritas.',
    mission: [
      'Terus meningkatkan kapasitas intelektual dan kapabilitas profesional.',
      'Menggunakan teknologi sebagai alat untuk memecahkan masalah dunia nyata.',
      'Membangun produk, sistem, dan inisiatif yang memiliki nilai jangka panjang.',
      'Menghubungkan pengetahuan dari berbagai disiplin ilmu.',
      'Mengembangkan kemandirian dan kemampuan menciptakan peluang.',
      'Menerjemahkan gagasan menjadi implementasi yang nyata.',
      'Menjaga rasa ingin tahu dan mengeksplorasi bidang di luar keahlian yang sudah ada.',
      'Berkontribusi pada pembangunan yang bermakna di masyarakat.',
    ],
  },
  threeDimensions: [
    {
      id: 'what-i-know',
      eyebrow: '01 · Apa yang Saya Kuasai',
      title: 'Pengalaman Profesional',
      summary:
        'Pengembangan web Full Stack berbasis PHP, Laravel, Vue.js, JavaScript, MySQL, dan RESTful API—teruji dalam sistem monitoring pemerintahan, platform pendidikan, administrasi akademik, dan aplikasi komersial.',
      href: '/expertise',
      cta: 'Lihat pengalaman & keahlian',
    },
    {
      id: 'what-i-explore',
      eyebrow: '02 · Apa yang Saya Eksplorasi',
      title: 'Teknologi & Bidang Eksplorasi',
      summary:
        'Pembelajaran dan eksperimen aktif di bidang AI & otomatisasi alur kerja, server Linux & jaringan nirkabel, telemetri ESP32/IoT, agrikultur dari sisi produksi hingga rantai nilai dan model bisnis, kewirausahaan mandiri, serta komunikasi pengetahuan.',
      href: '/exploration',
      cta: 'Jelajahi bidang eksplorasi',
    },
    {
      id: 'how-i-think',
      eyebrow: '03 · Cara Saya Berpikir',
      title: 'Cara Memahami dan Menyelesaikan Masalah',
      summary:
        'Memahami bagaimana setiap elemen berinteraksi di dalam sistem utuh sebelum merancang solusi—menimbang realitas operasional, menguji asumsi di bawah batasan nyata, dan menjembatani teori dengan eksekusi.',
      href: '/about#how-i-think',
      cta: 'Baca pendekatan berpikir',
    },
  ],
  personalOrientations: [
    'Pembelajaran berkelanjutan dan pengembangan diri',
    'Berpikir mandiri (independent thinking)',
    'Rasa ingin tahu intelektual',
    'Pemecahan masalah secara praktis',
    'Berpikir jangka panjang',
    'Berpikir sistemik (systems thinking)',
    'Eksperimen dan eksplorasi',
    'Membangun hal-hal yang bermakna',
    'Menciptakan nilai melalui pengetahuan dan aksi',
    'Teknologi sebagai alat menyelesaikan masalah nyata',
  ],
  valuesThemes: [
    {
      title: 'Berpikir Mandiri & Kejujuran Intelektual',
      description:
        'Memisahkan hasil yang terverifikasi dari asumsi, mengakui apa yang masih dalam tahap belajar, dan menghindari klaim yang dibesar-besarkan.',
    },
    {
      title: 'Eksekusi Praktis di Atas Teori Semata',
      description:
        'Menghargai bagaimana sesuatu benar-benar bekerja di lapangan, mengapa ia gagal, batasan apa yang ada, dan bagaimana konsep berubah menjadi implementasi nyata.',
    },
    {
      title: 'Adaptabilitas & Perbaikan Berkelanjutan',
      description:
        'Memandang pendekatan yang gagal, keterlambatan, dan perubahan kondisi sebagai umpan balik belajar yang valid tanpa menutup-nutupi proses.',
    },
    {
      title: 'Perspektif Jangka Panjang & Kontribusi Bermakna',
      description:
        'Mengutamakan sistem yang tahan lama, kebermanfaatan nyata, dan inisiatif yang berkelanjutan dibandingkan tren sesaat.',
    },
  ],
  thinkingApproaches: [
    {
      id: 'systems-thinking',
      title: 'Systems Thinking',
      summary:
        'Memahami relasi, ketergantungan, titik hambatan, dan umpan balik di dalam sistem digital maupun fisik sebelum melakukan intervensi.',
      domains: [
        'Perangkat lunak & sistem informasi',
        'Infrastruktur teknologi & jaringan',
        'Produksi & rantai nilai agrikultur',
        'Operasional bisnis & aktivitas ekonomi',
        'Proses organisasi & konteks sosial',
      ],
      practiceNotes: [
        'Pada aplikasi eMonev (Afila Media Karya), konsolidasi laporan antar satuan kerja menuntut pemetaan bagaimana input data unit, jadwal pelaporan, dan query database saling bergantung.',
        'Pada Smart School (SPEKTRUM) dan SIAMIK (IAIN Sorong), integrasi API dan modul akademik berarti menyelaraskan alur perangkat lunak dengan proses administrasi institusi.',
      ],
    },
    {
      id: 'problem-before-solution',
      title: 'Definisi Masalah Sebelum Pilihan Teknis',
      summary:
        'Memahami akar persoalan operasional, kendala manusia, dan tujuan utama sebelum memilih framework, sensor, maupun alat bisnis.',
      domains: ['Sistem informasi', 'Industri lokal & pedesaan', 'Perancangan produk'],
      practiceNotes: [
        'Memosisikan teknologi sebagai pendukung (enabler), bukan titik berangkat—terutama di sektor tradisional seperti agrikultur di mana rantai pasok dan realitas operasional sama pentingnya dengan perangkat lunak.',
      ],
    },
    {
      id: 'practical-execution',
      title: 'Eksekusi Praktis & Pengujian Nyata',
      summary:
        'Menerjemahkan gagasan menjadi implementasi konkret, mengujinya dalam kondisi realistis, dan mengamati perilaku aktualnya.',
      domains: ['Rekayasa web', 'Alur otomatisasi', 'Prototipe perangkat keras'],
      practiceNotes: [
        'Mengukur hasil optimasi database pada beban kerja produksi (seperti peningkatan performa eMonev hingga 40%) daripada sekadar mengasumsikan peningkatan teoretis.',
      ],
    },
    {
      id: 'critical-evaluation',
      title: 'Berpikir Kritis & Disiplin Bukti',
      summary:
        'Membedakan hasil terverifikasi dari hipotesis, membandingkan alternatif, serta menimbang kendala dan dampak lanjutan.',
      domains: ['Arsitektur sistem', 'Kelayakan bisnis', 'Riset mandiri'],
      practiceNotes: [
        'Memisahkan secara tegas antara keahlian mapan, eksperimen berjalan, dan pertanyaan terbuka di seluruh situs ini.',
      ],
    },
    {
      id: 'adaptability',
      title: 'Adaptif terhadap Batasan Dunia Nyata',
      summary:
        'Menyesuaikan arsitektur, alur kerja, dan rencana ketika berhadapan dengan keterbatasan sumber daya, realitas lapangan, atau temuan tak terduga.',
      domains: ['Deployment', 'Eksplorasi agribisnis', 'Pembangunan inisiatif mandiri'],
      practiceNotes: [
        'Menyediakan bagian khusus Constraints & Lessons Learned di dalam setiap catatan eksperimen.',
      ],
    },
    {
      id: 'cross-disciplinary',
      title: 'Sintesis Lintas Disiplin',
      summary:
        'Menghubungkan pola dari rekayasa perangkat lunak, infrastruktur, data, agrikultur, ekonomi, dan komunikasi untuk melihat masalah secara utuh.',
      domains: ['Teknologi + Agrikultur', 'Teknologi + Kewirausahaan', 'Komunikasi Pengetahuan'],
      practiceNotes: [
        'Mempelajari agrikultur tidak hanya lewat sensor IoT, tetapi juga lewat ekonomi produksi, penanganan pascapanen, akses pasar, dan model bisnis yang berkelanjutan.',
      ],
    },
  ] satisfies ThinkingLens[],
  boundaries: [
    {
      layer: 'Identitas Publik',
      description:
        'Profil profesional, kapabilitas terverifikasi, proyek terdokumentasi, bidang eksplorasi publik, visi personal, dan tulisan yang dipublikasikan.',
    },
    {
      layer: 'Berbagi Selektif',
      description:
        'Refleksi pilihan, tantangan yang ditemui selama eksperimen, progres pembelajaran, dan perspektif yang terus berkembang.',
    },
    {
      layer: 'Informasi Pribadi',
      description:
        'Urusan keluarga, detail personal sensitif, rutinitas pribadi, alamat jalan spesifik, dan rincian finansial tetap dijaga privat.',
    },
  ],
  collaborationAreas: [
    {
      title: 'Rekayasa Perangkat Lunak & Sistem Informasi',
      detail:
        'Sistem web Full Stack, arsitektur Laravel/Vue.js, optimasi performa database, dan integrasi API yang mengutamakan keandalan serta kejelasan.',
    },
    {
      title: 'AI & Otomatisasi Alur Kerja Praktis',
      detail:
        'Mengeksplorasi pemanfaatan AI dan alur otomatisasi (seperti n8n) untuk menyederhanakan proses operasional nyata.',
    },
    {
      title: 'Eksperimen Lintas Disiplin',
      detail:
        'Eksplorasi bersama yang memadukan teknologi, telemetri perangkat keras, ekosistem agrikultur, dan pemecahan masalah lokal.',
    },
    {
      title: 'Riset Mandiri & Produk Bermanfaat',
      detail:
        'Diskusi dan kolaborasi membangun produk yang tahan lama, inisiatif independen, serta pertukaran pengetahuan yang terstruktur.',
    },
  ],
  socialLinks,
};

export function getProfile(lang: Locale = 'id') {
  return lang === 'id' ? profileId : profileEn;
}

export const profile = profileEn;
