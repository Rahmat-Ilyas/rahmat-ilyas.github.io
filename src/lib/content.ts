import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';

export type InitiativeEntry = CollectionEntry<'initiatives'>;
export type JournalEntry = CollectionEntry<'journal'>;
export type PublicationState = 'private' | 'draft' | 'published' | 'archived';

export function isPublicState(state: PublicationState): boolean {
  return state === 'published' || state === 'archived';
}

export function getEntrySlug(entry: { id: string }): string {
  return entry.id.replace(/^(en|id)\//, '');
}

export async function getPublicInitiatives(lang: Locale = 'id'): Promise<InitiativeEntry[]> {
  const entries = await getCollection('initiatives', ({ data }) => {
    return isPublicState(data.publicationState) && data.lang === lang;
  });
  return entries.sort((a, b) => b.data.updatedAt.getTime() - a.data.updatedAt.getTime());
}

export async function getPublicJournal(lang: Locale = 'id'): Promise<JournalEntry[]> {
  const entries = await getCollection('journal', ({ data }) => {
    return isPublicState(data.publicationState) && data.lang === lang;
  });
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getInitiativesByTopic(
  topicSlug: string,
  lang: Locale = 'id'
): Promise<InitiativeEntry[]> {
  const entries = await getPublicInitiatives(lang);
  return entries.filter((entry) => entry.data.relatedTopics.includes(topicSlug));
}

export async function getJournalByTopic(
  topicSlug: string,
  lang: Locale = 'id'
): Promise<JournalEntry[]> {
  const entries = await getPublicJournal(lang);
  return entries.filter((entry) => entry.data.relatedTopics.includes(topicSlug));
}

export function formatEditorialDate(date: Date, locale: Locale = 'id'): string {
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

const journalFormatLabelsMap: Record<Locale, Record<JournalEntry['data']['format'], string>> = {
  en: {
    article: 'Published Article',
    insight: 'Insight & Perspective',
    'learning-note': 'Learning Note',
    'open-question': 'Open Question',
  },
  id: {
    article: 'Artikel Terpublikasi',
    insight: 'Perspektif & Analisis',
    'learning-note': 'Catatan Belajar',
    'open-question': 'Pertanyaan Terbuka',
  },
};

const initiativeKindLabelsMap: Record<Locale, Record<InitiativeEntry['data']['kind'], string>> = {
  en: {
    'case-study': 'Case Study',
    project: 'Project',
    experiment: 'Experiment',
    research: 'Independent Research',
  },
  id: {
    'case-study': 'Studi Kasus',
    project: 'Proyek',
    experiment: 'Eksperimen',
    research: 'Riset Mandiri',
  },
};

export function getJournalFormatLabels(lang: Locale): Record<JournalEntry['data']['format'], string> {
  return journalFormatLabelsMap[lang];
}

export function getInitiativeKindLabels(lang: Locale): Record<InitiativeEntry['data']['kind'], string> {
  return initiativeKindLabelsMap[lang];
}

export const journalFormatLabels = journalFormatLabelsMap.en;
export const initiativeKindLabels = initiativeKindLabelsMap.en;

/** Only advertise translated detail pages that will actually be generated. */
export async function getAvailableLocales(pathname: string): Promise<Locale[]> {
  const normalized = pathname.replace(/^\/(en|id)(?=\/|$)/, '').replace(/\/+$/, '');
  const match = normalized.match(/^\/(initiatives|journal)\/([^/]+)$/);
  if (!match) return ['id', 'en'];
  const [, collection, slug] = match;
  const locales: Locale[] = ['id', 'en'];
  const results = await Promise.all(locales.map(async (lang) => {
    const entries = collection === 'initiatives' ? await getPublicInitiatives(lang) : await getPublicJournal(lang);
    return entries.some((entry) => getEntrySlug(entry) === slug);
  }));
  return locales.filter((_, index) => results[index]);
}
