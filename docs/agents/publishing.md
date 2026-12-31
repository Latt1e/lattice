# Publishing Blog Posts

Follow these steps whenever the user asks to translate, format, categorize, or publish a post. Run step 5 only for publication.

## 1. Preserve language and voice

- Keep the draft's original language unless the author requests a translation.
- Outside translation, limit edits to structural formatting, grammar, and typos.
- Keep the author's wording, reasoning, and claims faithful to the draft; leave unstated ideas, derivations, or examples out.

### When the author requests a translation

1. Identify the main claim, its supporting context, and what the author wants the reader to do. Use any interpretation the author has confirmed.
2. Write naturally in the target language. Preserve who speaks, how certain they are, and how the argument develops.
3. Restate the translated title, abstract, and key claims in the source language. Compare them with the draft. Check for added conclusions, missing conditions, and shifts between personal experience and general claims.
4. Try answering each question in both languages. Revise if the translation invites a different kind of answer. For example, “哪些复杂性” asks readers to identify sources of complexity. “How much” invites an estimate.
5. Fix clear discrepancies directly. If context leaves materially different readings open, explain the difference in the author's language and ask which meaning they intend.

## 2. Classify and scaffold

Consult `docs/WRITING_GUIDE.md` for frontmatter templates and available MDX components.

- Choose the track:
  - `src/content/essays/<slug>.mdx` for long-form analyses.
  - `src/content/notes/<slug>.mdx` for shorter standalone notes (assign `status`: `seed`, `budding`, or `evergreen`).
  - `src/content/talks/<slug>.mdx` for talks and slide decks. The deck lives in `public/talks/<deck>.html` and is referenced by `slides: "/talks/<deck>.html"`; the layout embeds it, so the body holds only the outline. Optional `venue` and `duration` (minutes).
- Use a concise lowercase ASCII kebab-case `<slug>` (even for Chinese titles).
- Fill required frontmatter: `title`, `abstract` (essay, talk) or `excerpt` (note), `publishedAt` (today's `YYYY-MM-DD` unless specified), `topics` (one or more of `CS`, `AI`, `Math`), and freeform `tags`. Set `draft: false` unless the user asks for a draft.
- Save any images provided by the user into a co-located directory (`src/content/<essays|notes|talks>/<slug>/`) and reference them with relative paths (`./image.png`).

**Done when:** the `.mdx` file and any co-located images exist on disk with valid frontmatter matching `src/lib/content-schema.ts`.

## 3. Format with academic MDX

Apply MDX features where the draft naturally calls for them (see `docs/WRITING_GUIDE.md`):

- KaTeX inline (`$...$`) and numbered display (`$$ ... \tag{n} $$`) math.
- Auto-injected `<Definition>`, `<Theorem>`, `<Lemma>`, `<Proof>`, `<Remark>`, and `<Sidenote>` components (no imports needed).
- Fenced code blocks with language, optional `title="..."`, `showLineNumbers`, and `{line-range}` highlights.
- Obsidian callouts (`> [!note]`, `> [!intuition]`, etc.) and Mermaid blocks where appropriate.

**Done when:** all formatting accurately reflects the user's draft with zero unrequested content additions.

## 4. Verify locally

Run:

```bash
npm run build && npx tsc --noEmit
```

**Done when:** both commands exit `0` and `dist/<essays|notes|talks>/<slug>/index.html` is generated (skip the `dist/` check only if `draft: true`).

## 5. Commit and publish

Commit the new post and any co-located assets directly on `main` and push without waiting for confirmation (unless the user explicitly asked to preview first or set `draft: true`):

```bash
git add src/content/<essays|notes|talks>/<slug>* && git commit -m "content: add <slug>" && git push origin main
```

GitHub Actions (`.github/workflows/deploy-pages.yml`) builds and deploys to GitHub Pages automatically.

**Done when:** `git push origin main` succeeds and the reply reports the created file path, track/topics/tags, commit SHA, and live URL (`https://latt1e.github.io/lattice/<essays|notes|talks>/<slug>/`).
