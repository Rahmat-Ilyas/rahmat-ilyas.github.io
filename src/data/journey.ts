import type { Locale } from '@/lib/i18n';

export interface CapabilityTrack {
  title: string;
  stage: string;
  description: string;
  focusPoints: string[];
}

export interface MilestoneEntry {
  period: string;
  title: string;
  category: 'Education' | 'Professional' | 'Organization' | 'Identity';
  detail: string;
}

export interface FocusItem {
  area: string;
  detail: string;
}

export interface ChangelogEntry {
  date: string;
  title: string;
  kind: 'Direction' | 'Capability' | 'Discovery' | 'Reflection';
  summary: string;
}

const capabilityTracksEn: CapabilityTrack[] = [
  {
    title: 'Technical & Software Engineering',
    stage: 'Established & Deepening',
    description:
      'Progressed from foundational HTML/CSS internship work (2019) to architecting full-stack Laravel & Vue.js platforms, API integrations, and production query optimization.',
    focusPoints: [
      'Backend & frontend full-stack architecture',
      'Database performance optimization (verified up to 40% gain in eMonev)',
      'Expanding toward TypeScript, AI-assisted engineering, automation, and infrastructure',
    ],
  },
  {
    title: 'Systems Thinking & Problem Solving',
    stage: 'Active Practice',
    description:
      'Moving beyond isolated feature coding toward understanding dependencies across organizations, infrastructure, economic flows, and real-world operations.',
    focusPoints: [
      'Diagnosing root operational constraints before choosing technical tools',
      'Evaluating trade-offs across digital and physical domains',
      'Documenting experiments honestly—including constraints and failed hypotheses',
    ],
  },
  {
    title: 'Knowledge Organization & Communication',
    stage: 'Developing',
    description:
      'Deliberately improving how unfamiliar concepts are researched, structured, summarized, and explained clearly to both technical and non-technical audiences.',
    focusPoints: [
      'Separating raw Learning Notes from Insights and Published Articles',
      'Structuring idea frameworks and clear conceptual explanations',
      'Practicing presentation clarity and spontaneous conceptual communication',
    ],
  },
  {
    title: 'Independent Building & Cross-Disciplinary Exploration',
    stage: 'Exploring & Aspiring',
    description:
      'Broadening personal direction beyond employment into independent initiatives, agricultural industry understanding, and sustainable business building.',
    focusPoints: [
      'Studying agriculture across production, value chain, business models, and enabling tech',
      'Evaluating real-world business feasibility and operational execution',
      'Building a long-term personal platform that evolves alongside new capabilities',
    ],
  },
];

const capabilityTracksId: CapabilityTrack[] = [
  {
    title: 'Rekayasa Teknis & Perangkat Lunak',
    stage: 'Mapan & Terus Diperdalam',
    description:
      'Berkembang dari magang dasar web (2019) hingga merancang platform Full Stack Laravel & Vue.js, integrasi API, dan optimasi query skala produksi.',
    focusPoints: [
      'Arsitektur Full Stack backend & frontend',
      'Optimasi performa database (terverifikasi hingga 40% pada eMonev)',
      'Memperluas cakupan ke TypeScript, rekayasa berbantuan AI, otomatisasi, dan infrastruktur',
    ],
  },
  {
    title: 'Systems Thinking & Pemecahan Masalah',
    stage: 'Praktik Aktif',
    description:
      'Melangkah melampaui penulisan fitur terpisah menuju pemahaman ketergantungan lintas organisasi, infrastruktur, arus ekonomi, dan operasional nyata.',
    focusPoints: [
      'Mendiagnosis akar kendala operasional sebelum memilih perkakas teknis',
      'Menimbang trade-off antara ranah digital dan fisik',
      'Mendokumentasikan eksperimen secara jujur—termasuk kendala dan hipotesis yang gagal',
    ],
  },
  {
    title: 'Pengorganisasian Pengetahuan & Komunikasi',
    stage: 'Sedang Dikembangkan',
    description:
      'Melatih cara meriset topik baru, menyusun struktur informasi, merangkum konsep, dan menjelaskannya dengan jernih kepada audiens teknis maupun non-teknis.',
    focusPoints: [
      'Memisahkan Catatan Belajar mentah dari Perspektif dan Artikel Terpublikasi',
      'Menyusun kerangka gagasan dan penjelasan konseptual yang mudah dipahami',
      'Melatih kejelasan presentasi serta komunikasi konseptual secara spontan',
    ],
  },
  {
    title: 'Pembangunan Mandiri & Eksplorasi Lintas Disiplin',
    stage: 'Eksplorasi & Aspirasi',
    description:
      'Memperluas arah diri di luar pekerjaan konvensional menuju inisiatif independen, pemahaman industri agrikultur, dan pembangunan usaha berkelanjutan.',
    focusPoints: [
      'Mempelajari agrikultur dari sisi produksi, rantai nilai, model bisnis, dan teknologi pendukung',
      'Menilai kelayakan bisnis dunia nyata dan eksekusi operasional',
      'Membangun ruang digital jangka panjang yang ikut bertumbuh bersama kapabilitas baru',
    ],
  },
];

const milestonesEn: MilestoneEntry[] = [
  {
    period: '2016 – 2023',
    title: 'Information Systems — UIN Alauddin Makassar',
    category: 'Education',
    detail:
      'Completed undergraduate studies in Information Systems while building practical web engineering experience from 2019 onward.',
  },
  {
    period: '2018 – 2020',
    title: 'Campus Research & Martial Arts Organizations',
    category: 'Organization',
    detail:
      'Served in HMJ Sistem Informasi (Research & Development Division, 2018–2019) and Tapak Suci UIN Alauddin Makassar (Member, Baitul Arqam 12, 2018–2020).',
  },
  {
    period: 'Jun – Dec 2019',
    title: 'First Industry Step at Perawat.ID',
    category: 'Professional',
    detail:
      'Entered professional web development as an intern, learning foundational practices and contributing to landing page redesigns.',
  },
  {
    period: '2020 – 2022',
    title: 'Production Full-Stack Delivery Across Sectors',
    category: 'Professional',
    detail:
      'Built commerce & reseller RESTful systems (Technest Studio), academic administration modules for IAIN Sorong (SIAMIK Team), and Smart School API integrations for the South Sulawesi Education Department (SPEKTRUM).',
  },
  {
    period: 'Aug 2022 – Present',
    title: 'eMonev & Performance Engineering at Afila Media Karya',
    category: 'Professional',
    detail:
      'Developed eMonev using Laravel and Vue.js, automated cross-unit reporting consolidation, and improved query performance by up to 40%.',
  },
  {
    period: '2026',
    title: 'Rebuilding Personal Digital Identity (v2)',
    category: 'Identity',
    detail:
      'Replaced legacy template portfolios with a modular, content-driven digital space built to document verified work, cross-disciplinary exploration, experiments, and long-term growth.',
  },
];

const milestonesId: MilestoneEntry[] = [
  {
    period: '2016 – 2023',
    title: 'Sistem Informasi — UIN Alauddin Makassar',
    category: 'Education',
    detail:
      'Menyelesaikan studi sarjana Sistem Informasi sambil membangun pengalaman praktis rekayasa web sejak 2019.',
  },
  {
    period: '2018 – 2020',
    title: 'Organisasi Riset Kampus & Seni Bela Diri',
    category: 'Organization',
    detail:
      'Aktif di HMJ Sistem Informasi (Divisi Litbang, 2018–2019) dan Tapak Suci UIN Alauddin Makassar (Anggota Baitul Arqam 12, 2018–2020).',
  },
  {
    period: 'Jun – Des 2019',
    title: 'Langkah Industri Pertama di Perawat.ID',
    category: 'Professional',
    detail:
      'Memasuki dunia pengembangan web profesional sebagai peserta magang, mempelajari praktik dasar dan ikut meredesain landing page.',
  },
  {
    period: '2020 – 2022',
    title: 'Pengembangan Sistem Produksi Lintas Sektor',
    category: 'Professional',
    detail:
      'Membangun sistem pemesanan & manajemen reseller berbasis RESTful API (Technest Studio), modul akademik IAIN Sorong (SIAMIK Team), serta integrasi API Smart School Dinas Pendidikan Sulsel (SPEKTRUM).',
  },
  {
    period: 'Agu 2022 – Sekarang',
    title: 'eMonev & Optimasi Performa di Afila Media Karya',
    category: 'Professional',
    detail:
      'Mengembangkan eMonev dengan Laravel dan Vue.js, mengotomatiskan rekap laporan antar satuan kerja, dan meningkatkan performa query hingga 40%.',
  },
  {
    period: '2026',
    title: 'Membangun Ulang Identitas Digital Personal (v2)',
    category: 'Identity',
    detail:
      'Mengganti template portofolio lama dengan ruang digital modular berbasis konten untuk mendokumentasikan karya terverifikasi, eksplorasi lintas disiplin, eksperimen, dan pertumbuhan jangka panjang.',
  },
];

const currentFocusItemsEn: FocusItem[] = [
  {
    area: 'Software Engineering',
    detail: 'Full-stack production systems (Laravel, Vue.js, MySQL) and clean modular web architecture.',
  },
  {
    area: 'AI & Workflow Automation',
    detail: 'Exploring practical AI-assisted workflows and system integration tools like n8n.',
  },
  {
    area: 'Infrastructure & Telemetry',
    detail: 'Learning Linux server management, wireless networking, and ESP32 sensor prototyping.',
  },
  {
    area: 'Agriculture & Business Systems',
    detail: 'Studying agricultural production, value chains, and sustainable business models as real-world economic systems.',
  },
  {
    area: 'Communication & Writing',
    detail: 'Organizing learning notes, clarifying mental models, and documenting ideas transparently.',
  },
];

const currentFocusItemsId: FocusItem[] = [
  {
    area: 'Rekayasa Perangkat Lunak',
    detail: 'Sistem produksi Full Stack (Laravel, Vue.js, MySQL) dan arsitektur web modular yang bersih.',
  },
  {
    area: 'AI & Otomatisasi Alur Kerja',
    detail: 'Mengeksplorasi alur kerja berbantuan AI dan integrasi sistem menggunakan perkakas seperti n8n.',
  },
  {
    area: 'Infrastruktur & Telemetri',
    detail: 'Mempelajari administrasi server Linux, jaringan nirkabel, dan prototipe sensor ESP32.',
  },
  {
    area: 'Sistem Agrikultur & Bisnis',
    detail: 'Mempelajari produksi pertanian, rantai nilai, dan model bisnis berkelanjutan sebagai sistem ekonomi nyata.',
  },
  {
    area: 'Komunikasi & Penulisan',
    detail: 'Menyusun catatan belajar, memperjelas kerangka pikir, dan mendokumentasikan gagasan secara transparan.',
  },
];

const futureDirectionsEn: string[] = [
  'Build independent products, systems, and real-world initiatives that create durable value beyond conventional employment.',
  'Connect software, data, infrastructure, and physical-world operations—especially in traditional and local sectors such as agriculture.',
  'Develop stronger clarity in intellectual inquiry, business evaluation, and public communication.',
  'Maintain an honest public record of experiments, lessons learned, and evolving direction over time.',
];

const futureDirectionsId: string[] = [
  'Membangun produk, sistem, dan inisiatif dunia nyata secara mandiri yang memberi nilai tahan lama di luar jalur pekerjaan konvensional.',
  'Menghubungkan perangkat lunak, data, infrastruktur, dan operasional dunia fisik—khususnya pada sektor lokal dan tradisional seperti agrikultur.',
  'Mengasah ketajaman riset intelektual, evaluasi kelayakan bisnis, dan kejelasan komunikasi publik.',
  'Menjaga catatan publik yang jujur mengenai eksperimen, pelajaran dari kegagalan, dan perubahan arah dari waktu ke waktu.',
];

const evolutionChangelogEn: ChangelogEntry[] = [
  {
    date: 'Dec 2026',
    kind: 'Direction',
    title: 'Launched Modular Personal Identity & Growth Architecture',
    summary:
      'Shifted from a static developer CV site to an integrated platform organized around What I Know, What I Explore, and How I Think—adding Agriculture & Agribusiness value-chain inquiry, Entrepreneurship, and Learning Communication.',
  },
  {
    date: 'Aug 2022 – Present',
    kind: 'Capability',
    title: 'Deepened Systems Consolidation & Performance Tuning',
    summary:
      'Through eMonev development at Afila Media Karya, strengthened architectural thinking around cross-unit reporting and measurable database optimization.',
  },
];

const evolutionChangelogId: ChangelogEntry[] = [
  {
    date: 'Des 2026',
    kind: 'Direction',
    title: 'Meluncurkan Arsitektur Identitas & Pertumbuhan Personal Modular',
    summary:
      'Beralih dari situs CV statis menjadi ruang terpadu berbasis Apa yang Saya Kuasai, Apa yang Saya Eksplorasi, dan Cara Saya Berpikir—menambahkan kajian rantai nilai agrikultur, kewirausahaan, serta komunikasi pengetahuan.',
  },
  {
    date: 'Agu 2022 – Sekarang',
    kind: 'Capability',
    title: 'Memperdalam Konsolidasi Sistem & Optimasi Performa',
    summary:
      'Melalui pengembangan eMonev di Afila Media Karya, memperkuat pola pikir arsitektural terkait pelaporan lintas unit dan optimasi database terukur.',
  },
];

export function getJourneyData(lang: Locale = 'id') {
  return lang === 'id'
    ? {
        capabilityTracks: capabilityTracksId,
        milestones: milestonesId,
        currentFocusItems: currentFocusItemsId,
        futureDirections: futureDirectionsId,
        evolutionChangelog: evolutionChangelogId,
      }
    : {
        capabilityTracks: capabilityTracksEn,
        milestones: milestonesEn,
        currentFocusItems: currentFocusItemsEn,
        futureDirections: futureDirectionsEn,
        evolutionChangelog: evolutionChangelogEn,
      };
}

export const capabilityTracks = capabilityTracksEn;
export const milestones = milestonesEn;
export const currentFocusItems = currentFocusItemsEn;
export const futureDirections = futureDirectionsEn;
export const evolutionChangelog = evolutionChangelogEn;
