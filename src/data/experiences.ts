import type { Locale } from '@/lib/i18n';

export interface WorkExperience {
  organization: string;
  role: string;
  period: string;
  domain: string;
  highlights: string[];
  relatedInitiativeSlug?: string;
}

export interface EducationEntry {
  institution: string;
  program: string;
  period: string;
  note?: string;
}

export interface OrganizationEntry {
  organization: string;
  role: string;
  period: string;
  reflection: string;
}

const workExperiencesEn: WorkExperience[] = [
  {
    organization: 'Afila Media Karya',
    role: 'Full Stack Developer',
    period: 'August 2022 – Present',
    domain: 'Government Monitoring & Reporting Systems',
    highlights: [
      'Developed an eMonev (Monitoring and Evaluation) application using Laravel and Vue.js.',
      'Implemented automated reporting systems for consolidating data across organizational units.',
      'Optimized database queries, improving application performance by up to 40%.',
    ],
    relatedInitiativeSlug: 'emonev-afila-media-karya',
  },
  {
    organization: 'SPEKTRUM',
    role: 'Full Stack Developer',
    period: 'December 2021 – June 2022',
    domain: 'Public Education Platforms',
    highlights: [
      'Contributed to the development of a Smart School application for the South Sulawesi Education Department.',
      'Integrated internal APIs for school and teacher data management.',
    ],
    relatedInitiativeSlug: 'smart-school-spektrum',
  },
  {
    organization: 'SIAMIK Team',
    role: 'Full Stack Developer',
    period: 'February 2021 – October 2021',
    domain: 'Higher Education Information Systems',
    highlights: [
      'Contributed to the development of an Academic Information System (SIAMIK) for IAIN Sorong.',
      'Developed student registration modules and academic administration dashboards.',
    ],
    relatedInitiativeSlug: 'siamik-iain-sorong',
  },
  {
    organization: 'Technest Studio',
    role: 'Full Stack Developer',
    period: 'January 2020 – February 2021',
    domain: 'Commercial Web & Mobile-Backend Integration',
    highlights: [
      'Developed a food ordering website.',
      'Developed a reseller management application.',
      'Implemented RESTful APIs for backend and mobile application integration.',
    ],
    relatedInitiativeSlug: 'technest-commerce-and-reseller-systems',
  },
  {
    organization: 'Perawat.ID',
    role: 'Web Developer (Intern)',
    period: 'June 2019 – December 2019',
    domain: 'Foundational Web Development',
    highlights: [
      'Learned foundational web development practices.',
      'Participated in website and landing page redesign activities.',
    ],
  },
];

const workExperiencesId: WorkExperience[] = [
  {
    organization: 'Afila Media Karya',
    role: 'Full Stack Developer',
    period: 'Agustus 2022 – Sekarang',
    domain: 'Sistem Monitoring & Pelaporan Pemerintahan',
    highlights: [
      'Mengembangkan aplikasi eMonev (Monitoring dan Evaluasi) berbasis Laravel dan Vue.js.',
      'Mengimplementasikan sistem pelaporan otomatis untuk rekap data antar satuan kerja.',
      'Melakukan optimasi query database, yang berhasil meningkatkan performa aplikasi hingga 40%.',
    ],
    relatedInitiativeSlug: 'emonev-afila-media-karya',
  },
  {
    organization: 'SPEKTRUM',
    role: 'Full Stack Developer',
    period: 'Desember 2021 – Juni 2022',
    domain: 'Platform Pendidikan Publik',
    highlights: [
      'Berperan dalam pengembangan aplikasi Smart School untuk Dinas Pendidikan Sulawesi Selatan.',
      'Mengintegrasikan API internal untuk pengelolaan data sekolah dan guru secara real-time.',
    ],
    relatedInitiativeSlug: 'smart-school-spektrum',
  },
  {
    organization: 'SIAMIK Team',
    role: 'Full Stack Developer',
    period: 'Februari 2021 – Oktober 2021',
    domain: 'Sistem Informasi Perguruan Tinggi',
    highlights: [
      'Terlibat dalam pembuatan Sistem Informasi Akademik (SIAMIK) di kampus IAIN Sorong.',
      'Mengembangkan modul pendaftaran mahasiswa dan dashboard administrasi akademik.',
    ],
    relatedInitiativeSlug: 'siamik-iain-sorong',
  },
  {
    organization: 'Technest Studio',
    role: 'Full Stack Developer',
    period: 'Januari 2020 – Februari 2021',
    domain: 'Web Komersial & Integrasi Backend-Mobile',
    highlights: [
      'Mengembangkan website pemesanan makanan dan aplikasi manajemen reseller.',
      'Menerapkan RESTful API untuk integrasi backend dengan aplikasi mobile.',
    ],
    relatedInitiativeSlug: 'technest-commerce-and-reseller-systems',
  },
  {
    organization: 'Perawat.ID',
    role: 'Web Developer (Magang)',
    period: 'Juni 2019 – Desember 2019',
    domain: 'Dasar Pengembangan Web',
    highlights: [
      'Mempelajari dasar-dasar pengembangan web.',
      'Aktif dalam proses redesain website dan landing page.',
    ],
  },
];

const educationHistoryEn: EducationEntry[] = [
  {
    institution: 'Universitas Islam Negeri Alauddin Makassar',
    program: 'Information Systems',
    period: '2016 – 2023',
    note: 'Began exploring web development during university years alongside organizational involvement and early industry internships.',
  },
  {
    institution: 'SMAN 02 Bulukumba',
    program: 'Natural Sciences',
    period: '2013 – 2016',
  },
];

const educationHistoryId: EducationEntry[] = [
  {
    institution: 'Universitas Islam Negeri Alauddin Makassar',
    program: 'Sistem Informasi',
    period: '2016 – 2023',
    note: 'Mulai mendalami pengembangan web selama masa kuliah sambil aktif berorganisasi dan memulai pengalaman magang di industri.',
  },
  {
    institution: 'SMA Negeri 02 Bulukumba',
    program: 'Ilmu Pengetahuan Alam',
    period: '2013 – 2016',
  },
];

const organizationalExperiencesEn: OrganizationEntry[] = [
  {
    organization: 'HMJ Sistem Informasi — UIN Alauddin Makassar',
    role: 'Research and Development Division Member',
    period: '2018 – 2019',
    reflection:
      'Early structured environment for collaborative inquiry, student research initiatives, and technical peer learning during university.',
  },
  {
    organization: 'Tapak Suci — UIN Alauddin Makassar',
    role: 'Member (Baitul Arqam 12)',
    period: '2018 – 2020',
    reflection:
      'Long-term discipline, personal resilience, and community commitment alongside academic and early engineering work.',
  },
];

const organizationalExperiencesId: OrganizationEntry[] = [
  {
    organization: 'HMJ Sistem Informasi — UIN Alauddin Makassar',
    role: 'Anggota Divisi Litbang (Penelitian & Pengembangan)',
    period: '2018 – 2019',
    reflection:
      'Lingkungan terstruktur awal untuk riset mahasiswa, inisiatif pengembangan keilmuan, dan belajar kolaboratif selama masa kuliah.',
  },
  {
    organization: 'Tapak Suci — UIN Alauddin Makassar',
    role: 'Anggota (Baitul Arqam 12)',
    period: '2018 – 2020',
    reflection:
      'Melatih kedisiplinan jangka panjang, ketangguhan diri, dan komitmen bermasyarakat di samping studi serta awal karier rekayasa.',
  },
];

export function getWorkExperiences(lang: Locale = 'id'): WorkExperience[] {
  return lang === 'id' ? workExperiencesId : workExperiencesEn;
}

export function getEducationHistory(lang: Locale = 'id'): EducationEntry[] {
  return lang === 'id' ? educationHistoryId : educationHistoryEn;
}

export function getOrganizationalExperiences(lang: Locale = 'id'): OrganizationEntry[] {
  return lang === 'id' ? organizationalExperiencesId : organizationalExperiencesEn;
}

export const workExperiences = workExperiencesEn;
export const educationHistory = educationHistoryEn;
export const organizationalExperiences = organizationalExperiencesEn;
