import type { APIRoute, GetStaticPaths } from 'astro';
import { getPublishedTalks, type PublishedTalk } from '../../../lib/collections';
import { renderOgCard } from '../../../lib/og-card';
import { OG_CAPTION } from '../../../lib/syndication';

export const getStaticPaths = (async () => {
  const talks = await getPublishedTalks();
  return talks.map((talk) => ({ params: { slug: talk.slug }, props: { talk } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ talk: PublishedTalk }> = async ({ props }) =>
  new Response(
    await renderOgCard({
      title: props.talk.data.title,
      eyebrow: 'Talk',
      topics: props.talk.data.topics,
      caption: OG_CAPTION,
    }),
    { headers: { 'Content-Type': 'image/png' } },
  );
