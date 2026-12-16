import { en, type UiDictionary } from '@/data/i18n/en';
import { id } from '@/data/i18n/id';

export type Locale = 'id' | 'en';

export function getUi(lang: Locale = 'id'): UiDictionary {
  return lang === 'en' ? en : id;
}

export function localizePath(path: string, lang: Locale = 'id'): string {
  const [rawPath, hash] = path.split('#');
  const cleanPath =
    rawPath === '/'
      ? ''
      : rawPath.replace(/^\/(en|id)(?=\/|$)/, '').replace(/\/+$/, '');
  const base = lang === 'en' ? (cleanPath ? `/en${cleanPath}` : '/en') : cleanPath || '/';
  return hash ? `${base}#${hash}` : base;
}

export function getAlternatePath(pathname: string, targetLang: Locale): string {
  const withoutTrailing = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const stripped = withoutTrailing.replace(/^\/(en|id)(?=\/|$)/, '') || '/';
  if (targetLang === 'en') {
    return stripped === '/' ? '/en' : `/en${stripped}`;
  }
  return stripped;
}

const statusTranslationsId: Record<string, string> = {
  Idea: 'Ide Awal',
  Exploring: 'Sedang Dieksplorasi',
  Planning: 'Perencanaan',
  Experimenting: 'Sedang Diuji Coba',
  'In Development': 'Dalam Pengembangan',
  Active: 'Aktif',
  Completed: 'Selesai',
  'On Hold': 'Ditunda',
  Archived: 'Diarsipkan',
  'Currently Learning': 'Sedang Dipelajari',
  Aspiring: 'Arah Masa Depan',
  Experienced: 'Berpengalaman',
  Proficient: 'Mahir',
  'Hands-on Experience': 'Pengalaman Praktis',
  'Established Expertise': 'Keahlian Teruji',
  'Practical Experience': 'Pengalaman Praktik',
  Learning: 'Pembelajaran',
  Perspective: 'Perspektif',
  Education: 'Pendidikan',
  Professional: 'Profesional',
  Organization: 'Organisasi',
  Identity: 'Identitas',
  Direction: 'Arah',
  Capability: 'Kapabilitas',
  Discovery: 'Temuan',
  Reflection: 'Refleksi',
};

export function translateBadge(label: string, lang: Locale = 'id'): string {
  if (lang === 'en') return label;
  return statusTranslationsId[label] ?? label;
}
