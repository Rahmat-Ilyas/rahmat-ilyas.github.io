import type { Locale } from '@/lib/i18n';

export type ProficiencyLabel =
  | 'Experienced'
  | 'Proficient'
  | 'Hands-on Experience';

export interface TechnicalSkill {
  name: string;
  tier: 'Primary' | 'Additional';
  proficiency: ProficiencyLabel;
  context: string;
}

export interface CapabilityWithEvidence {
  capability: string;
  summary: string;
  evidenceProjects: string[];
}

const technicalSkillsEn: TechnicalSkill[] = [
  {
    name: 'PHP',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Core server-side language across multi-year production web applications.',
  },
  {
    name: 'Laravel',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Primary backend & full-stack framework for eMonev, reporting, and API platforms.',
  },
  {
    name: 'JavaScript',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Frontend application logic, interactive interfaces, and client-server integration.',
  },
  {
    name: 'Vue.js',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Component-driven frontend architecture paired with Laravel in production.',
  },
  {
    name: 'MySQL',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Relational schema design, multi-unit data consolidation, and query performance tuning.',
  },
  {
    name: 'RESTful API',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Designing and integrating internal and mobile-facing APIs across teams.',
  },
  {
    name: 'Git',
    tier: 'Primary',
    proficiency: 'Proficient',
    context: 'Version control and collaborative development workflows across engineering teams.',
  },
  {
    name: 'Node.js',
    tier: 'Additional',
    proficiency: 'Hands-on Experience',
    context: 'JavaScript runtime tooling and backend scripting in web development workflows.',
  },
  {
    name: 'jQuery',
    tier: 'Additional',
    proficiency: 'Proficient',
    context: 'Legacy and foundational DOM/AJAX interactions in earlier production systems.',
  },
  {
    name: 'TypeScript',
    tier: 'Additional',
    proficiency: 'Hands-on Experience',
    context: 'Typed JavaScript for more maintainable frontend and static-web architectures.',
  },
];

const technicalSkillsId: TechnicalSkill[] = [
  {
    name: 'PHP',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Bahasa server-side utama di berbagai aplikasi web produksi lintas tahun.',
  },
  {
    name: 'Laravel',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Framework backend & full-stack utama untuk eMonev, pelaporan otomatis, dan platform API.',
  },
  {
    name: 'JavaScript',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Logika antarmuka frontend, interaktivitas pengguna, dan integrasi client-server.',
  },
  {
    name: 'Vue.js',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Arsitektur antarmuka berbasis komponen yang dipasangkan dengan Laravel di lingkungan produksi.',
  },
  {
    name: 'MySQL',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Perancangan skema relasional, konsolidasi data lintas unit, dan optimasi performa query.',
  },
  {
    name: 'RESTful API',
    tier: 'Primary',
    proficiency: 'Experienced',
    context: 'Perancangan dan integrasi API internal maupun API untuk aplikasi mobile lintas tim.',
  },
  {
    name: 'Git',
    tier: 'Primary',
    proficiency: 'Proficient',
    context: 'Kontrol versi dan alur kerja kolaboratif bersama tim pengembang.',
  },
  {
    name: 'Node.js',
    tier: 'Additional',
    proficiency: 'Hands-on Experience',
    context: 'Perkakas runtime JavaScript dan scripting backend dalam alur pengembangan web.',
  },
  {
    name: 'jQuery',
    tier: 'Additional',
    proficiency: 'Proficient',
    context: 'Manipulasi DOM dan interaksi AJAX pada sistem web generasi sebelumnya.',
  },
  {
    name: 'TypeScript',
    tier: 'Additional',
    proficiency: 'Hands-on Experience',
    context: 'JavaScript bertipe statis untuk arsitektur frontend dan web statis yang lebih terstruktur.',
  },
];

const professionalCapabilitiesEn: CapabilityWithEvidence[] = [
  {
    capability: 'Full Stack Web & Information System Development',
    summary:
      'End-to-end delivery of production systems spanning government monitoring, public education, higher education, and SME commerce.',
    evidenceProjects: [
      'eMonev (Afila Media Karya)',
      'Smart School (SPEKTRUM / South Sulawesi Education Dept.)',
      'SIAMIK (IAIN Sorong)',
      'Food Ordering & Reseller Apps (Technest Studio)',
    ],
  },
  {
    capability: 'Database Design & Query Performance Optimization',
    summary:
      'Structuring relational models for organizational data consolidation and resolving bottlenecks in live workloads.',
    evidenceProjects: [
      'eMonev database query optimization improving performance by up to 40% (CV-verified)',
    ],
  },
  {
    capability: 'API Development & Service Integration',
    summary:
      'Connecting web frontends, internal institutional systems, mobile clients, and third-party services.',
    evidenceProjects: [
      'Smart School internal APIs for school & teacher data',
      'Technest Studio RESTful APIs for backend and mobile integration',
    ],
  },
  {
    capability: 'Application Architecture, Security & Deployment Automation',
    summary:
      'Designing maintainable code structures, safeguarding production data flows, and streamlining deployment workflows.',
    evidenceProjects: [
      'Multi-unit automated reporting in eMonev',
      'Production web operations across Afila Media Karya',
    ],
  },
];

const professionalCapabilitiesId: CapabilityWithEvidence[] = [
  {
    capability: 'Pengembangan Web Full Stack & Sistem Informasi',
    summary:
      'Pengembangan sistem skala produksi dari ujung ke ujung untuk sektor monitoring pemerintahan, pendidikan publik, perguruan tinggi, dan UMKM.',
    evidenceProjects: [
      'eMonev (Afila Media Karya)',
      'Smart School (SPEKTRUM / Dinas Pendidikan Sulawesi Selatan)',
      'SIAMIK (IAIN Sorong)',
      'Website Pemesanan Makanan & Manajemen Reseller (Technest Studio)',
    ],
  },
  {
    capability: 'Perancangan Database & Optimasi Performa Query',
    summary:
      'Menyusun model data relasional untuk konsolidasi antar unit organisasi dan mengatasi hambatan performa pada beban kerja nyata.',
    evidenceProjects: [
      'Optimasi query database eMonev yang meningkatkan performa aplikasi hingga 40% (terverifikasi CV)',
    ],
  },
  {
    capability: 'Pengembangan API & Integrasi Layanan',
    summary:
      'Menghubungkan antarmuka web, sistem internal institusi, aplikasi mobile, dan layanan pihak ketiga secara andal.',
    evidenceProjects: [
      'API internal Smart School untuk pengelolaan data sekolah dan guru secara real-time',
      'RESTful API Technest Studio untuk integrasi backend dengan aplikasi mobile',
    ],
  },
  {
    capability: 'Arsitektur Aplikasi, Keamanan & Otomatisasi Deployment',
    summary:
      'Merancang struktur kode yang mudah dirawat, menjaga keamanan alur data produksi, dan merapikan proses deployment.',
    evidenceProjects: [
      'Sistem pelaporan otomatis lintas satuan kerja pada eMonev',
      'Operasional web skala produksi di Afila Media Karya',
    ],
  },
];

export function getTechnicalSkills(lang: Locale = 'id'): TechnicalSkill[] {
  return lang === 'id' ? technicalSkillsId : technicalSkillsEn;
}

export function getProfessionalCapabilities(lang: Locale = 'id'): CapabilityWithEvidence[] {
  return lang === 'id' ? professionalCapabilitiesId : professionalCapabilitiesEn;
}

export const technicalSkills = technicalSkillsEn;
export const professionalCapabilities = professionalCapabilitiesEn;
