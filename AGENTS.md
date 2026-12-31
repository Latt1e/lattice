## Agent skills

### Issue tracker

Issues and specs are tracked as local markdown files under `.scratch/<feature-slug>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at the repo root, created lazily). See `docs/agents/domain.md`.

## Publishing posts

When the user provides a draft or asks to translate, format, categorize, or publish a post, follow `docs/agents/publishing.md`. Keep the original language unless the user requests a translation. Otherwise limit edits to formatting, grammar, and typos. For publication, verify the build and push directly to `main`.
