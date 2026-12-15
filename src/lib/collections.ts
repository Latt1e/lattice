import { getCollection, type CollectionEntry } from 'astro:content';
import {
  aggregateTags,
  calculateReadingTime,
  filterPublished,
  getEntriesByTag,
  groupSeries,
  normalizeEntrySlug,
  sortByPublishedDesc,
  type ReadingTimeResult,
  type SeriesGroup,
  type TagSummary,
} from './content-domain';

type Track = 'essays' | 'notes' | 'talks';

type Enriched<C extends Track> = CollectionEntry<C> & {
  slug: string;
  readingTime: ReadingTimeResult;
};

export type PublishedEssay = Enriched<'essays'>;
export type PublishedNote = Enriched<'notes'>;
export type PublishedTalk = Enriched<'talks'>;

function enrichEntry<C extends Track>(entry: CollectionEntry<C>): Enriched<C> {
  // Talks are timed by their spoken duration; essays and notes by optional readingTime.
  const data = entry.data as { duration?: number; readingTime?: number };
  const overrideMinutes = data.duration ?? data.readingTime;
  return {
    ...entry,
    slug: normalizeEntrySlug(entry.id),
    readingTime: calculateReadingTime(entry.body ?? '', overrideMinutes),
  };
}

/** Loads a collection with drafts excluded (single filter pass), newest-first, enriched for rendering. */
async function getPublished<C extends Track>(collection: C): Promise<Enriched<C>[]> {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  return sortByPublishedDesc(filterPublished(entries)).map(enrichEntry);
}

export async function getPublishedEssays(): Promise<PublishedEssay[]> {
  return getPublished('essays');
}

export async function getPublishedNotes(): Promise<PublishedNote[]> {
  return getPublished('notes');
}

export async function getPublishedTalks(): Promise<PublishedTalk[]> {
  return getPublished('talks');
}

export async function getPublishedSeries(): Promise<SeriesGroup<PublishedEssay>[]> {
  const essays = await getPublishedEssays();
  return groupSeries(essays);
}

type PublishedTagSummary = TagSummary<PublishedEssay, PublishedNote, PublishedTalk>;

export async function getPublishedTags(): Promise<PublishedTagSummary[]> {
  const [essays, notes, talks] = await Promise.all([
    getPublishedEssays(),
    getPublishedNotes(),
    getPublishedTalks(),
  ]);
  return aggregateTags(essays, notes, talks);
}

export async function getPublishedEntriesByTag(
  tagOrSlug: string,
): Promise<PublishedTagSummary | null> {
  const [essays, notes, talks] = await Promise.all([
    getPublishedEssays(),
    getPublishedNotes(),
    getPublishedTalks(),
  ]);
  return getEntriesByTag(tagOrSlug, essays, notes, talks);
}
