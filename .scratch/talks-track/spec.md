Status: resolved

# Spec: Talks track

## Problem Statement

The blog has two tracks: **Essays** (long-form analyses) and **Notes** (short working notes with a seed/budding/evergreen maturity). The SVM proseminar talk is an 80-minute slide deck with a short outline wrapped around it. It is too big to be a Note, and it is not prose, so it doesn't fit as an Essay either. The author has no proper home for talks, seminar presentations, or other slide-based work. As a result the talk shows a meaningless maturity badge and sits among small notes.

## Solution

Add a third content track, **Talks**, built for slide-based presentations. Each Talk has its own page that shows when and where it was given, how long it runs, its topics and tags, and a short abstract and outline, with the slide deck embedded and a "full screen" link. Talks get their own archive page (with a topic filter) and their own nav entry. They also appear on tag pages, in RSS/Atom feeds, in site search, and get OpenGraph cards. The SVM proseminar talk moves from Notes to Talks, and the old Note URL redirects to the new address.

## User Stories

1. As the author, I want a dedicated Talks track, so that slide-based presentations are not forced into Essays or Notes.
2. As the author, I want to declare a Talk with frontmatter (title, abstract, date, topics, tags), so that publishing a talk feels the same as publishing an essay or note.
3. As the author, I want to point a Talk at a static slide deck path, so that the Talk page embeds the deck without me hand-writing iframe markup.
4. As the author, I want to record the talk's venue (for example "Proseminar, KIT"), so that readers know the context it was given in.
5. As the author, I want to record the talk's duration in minutes, so that readers see "80 min talk" instead of a misleading word-count reading time.
6. As the author, I want Talks to have no maturity status, so that I am not asked to pick seed/budding/evergreen for a finished presentation.
7. As the author, I want invalid Talk frontmatter (missing title, abstract, slides; unknown topic; bad dates; updatedAt before publishedAt) to fail the build, so that mistakes are caught before deployment.
8. As the author, I want draft Talks excluded everywhere, so that I can stage a talk before giving it.
9. As the author, I want the MDX body of a Talk to keep supporting math, callouts, and academic components, so that I can write an outline with formulas.
10. As a reader, I want a "Talks" link in the main navigation, so that I can find all presentations.
11. As a reader, I want the nav item highlighted while I'm on any Talks page, so that I know where I am.
12. As a reader, I want a Talks archive listing every talk newest-first with date, venue, duration, topics, abstract, and tags, so that I can choose one.
13. As a reader, I want to filter the Talks archive by topic (CS / AI / Math), so that it behaves like the other archives.
14. As a reader, I want a clear empty state on the Talks archive when nothing is published, so that the page never looks broken.
15. As a reader, I want a Talk page that embeds the slide deck in a 16:9 frame, so that I can flip through it in place.
16. As a reader, I want an "Open the slides full screen" link on the Talk page, so that I can present or read it comfortably.
17. As a reader, I want a "← All Talks" link at the bottom of a Talk page, so that I can go back to the archive.
18. As a reader, I want comments on a Talk (when enabled), so that I can discuss it like any other post.
19. As a reader, I want tag pages to list Talks alongside Essays and Notes, so that following a tag shows everything on that subject.
20. As a reader, I want tag counts to include Talks, so that the tag cloud reflects all content.
21. As a feed subscriber, I want new Talks in the RSS and Atom feeds, categorised as "Talk", so that I'm notified about them.
22. As someone sharing a link, I want a Talk to have its own OpenGraph card labelled "Talk", so that previews look right on social media.
23. As a reader using site search, I want Talk pages indexed, so that searching "SVM" finds the talk.
24. As a reader, I want the home page to show recent Talks when any exist, so that new talks are discoverable from the front page.
25. As a reader with an old bookmark to the SVM note, I want to be redirected to its new Talk page, so that the link doesn't break.
26. As the author, I want the writing guide and publishing doc to describe the Talks track and its frontmatter, so that future agents put talks in the right place.

## Implementation Decisions

- **New content collection `talks`**, loaded from its own content directory, parallel to essays and notes.
- **Talk frontmatter schema** (in the content-schema module, sharing existing helpers for strict dates, topics, tags):
  - `title` (required, non-blank), `abstract` (required, non-blank)
  - `publishedAt` (required; the date the talk was given), `updatedAt` (optional; must not precede `publishedAt`)
  - `venue` (optional, non-blank string)
  - `slides` (required; site-root-relative path to the static deck, must start with `/`, e.g. `/talks/svm.html`)
  - `duration` (optional positive integer minutes)
  - `topics`, `tags`, `comments` (default true), `draft` (default false)
  - No `status`/maturity, no `series`, no `featured`.
- **Domain module**: `TalkEntry` type. Tag aggregation is generalised so every `TagSummary` carries a `talks` list, and talks count toward `totalCount`. Talks are an optional extra argument, so existing two-track callers keep working.
- **Collections module**: `getPublishedTalks()` with the same enrichment (slug, reading time). For talks the reading-time override is `duration`. Tag loaders include talks.
- **Feeds module**: `FeedTrack` gains `'talk'`; talks link to `/talks/<slug>/`, summary = abstract, RSS category "Talk", Atom term `talk`. `buildFeedItems` takes talks as an optional extra argument.
- **OG module**: `getOgImagePath('talk', slug)` → `/og/talks/<slug>.png`; new OG route with the eyebrow "Talk".
- **Talk layout**: eyebrow "Talk", meta line (date · venue · "N min talk" · topics), abstract, tags, the MDX body (outline), the embedded deck and the full-screen link generated from `slides`, back link, comments. The deck markup moves out of the MDX body into the layout.
- **Pages**: Talks archive (with topic filter and the existing filter script), Talk detail route, OG route. Tag archive gets a "Talks" section. Home gets a "Talks" section shown only when at least one talk exists.
- **Navigation**: nav becomes Home / Essays / Notes / Talks / About.
- **Search** placeholder mentions talks. Talk pages are indexed via the same `data-pagefind-body` marker.
- **Migration**: the SVM post moves to the talks collection with slug `svm-proseminar` (the old `-talk` suffix is redundant under `/talks/`). `excerpt` → `abstract`, `status` and `readingTime` dropped, `duration: 80`, `venue: "Proseminar"`, `slides: "/talks/svm.html"`. The static deck stays where it is. A static redirect maps the old Note URL to the new Talk URL.
- **Docs**: the writing guide gets a Talk frontmatter template, and the publishing doc lists the third track.

## Testing Decisions

- Good tests assert externally visible behaviour (parsed frontmatter, aggregated tag buckets, feed items/XML, generated routes), not internal structure.
- **Unit seams (existing, preferred)**:
  - content-schema tests: talk schema accepts a valid talk with defaults and rejects blank title/abstract, missing/relative `slides`, a non-positive duration, unknown topic, and reversed dates. Prior art: the essay/note schema tests.
  - content-domain tests: tag aggregation buckets talks, excludes draft talks, counts them in `totalCount`, and stays backward compatible when talks are omitted. Prior art: the existing aggregateTags/getEntriesByTag tests.
  - feeds-and-og tests: talks merge into feed items with `/talks/` links and the "Talk" category; `getOgImagePath('talk', …)`. Prior art: the existing feed tests.
  - site-config test: nav includes Talks.
- **Build check**: `npm run build && npx tsc --noEmit` succeeds and produces the talk page, the talks archive, the OG card, and the redirect page.
- e2e specs that assert the nav order/labels are updated to match. The full e2e suite runs once before delivery only if cheap. The unit tests plus the build cover the risk.

## Out of Scope

- Converting slide decks into prose or authoring new talk content.
- A slide-deck authoring pipeline (decks stay hand-built static HTML).
- Series support, featured flags, or maturity for talks.
- Per-talk video recordings or PDF exports.
- Topic-filter integration of the new home Talks section beyond what the existing filter script does with buckets.

## Further Notes

- The existing frontmatter `readingTime` override on notes/essays stays. It was added for the SVM note and is no longer used by it, but remains harmless and useful.
- Giscus is mapped by pathname, so comments on the old Note URL (if any) won't follow the move. This is acceptable for a week-old post.

## Comments

- 2026-12-16: Implemented. Unit tests + build (with and without SITE_BASE) pass. 4 e2e specs (empty-site/empty-feed/search "No results") fail identically on the pre-change main; they assume a site with no posts and are untouched.
