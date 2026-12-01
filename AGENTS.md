# AGENTS.md - `agent-media-specs`

Instructions for AI coding agents working on this repository (Codex, Antigravity, Claude Code, Cursor and others). `CLAUDE.md` imports this file, so there is a single source of rules.

This repository maintains machine-readable media specifications (`video`, `social-images`, `web-icons`), their JSON Schemas, generated Markdown docs and export presets for AI agents and developers. It is part of the **fabio-nico** open-source toolkit.

## Architecture

- `specs/<domain>/<platform>.json`: **canonical source of truth.** All data changes happen here.
- `schemas/`: JSON Schemas (draft 2020-12). `common.schema.json` holds shared definitions; each domain has its own schema.
- `scripts/build.ts`: validates specs and regenerates outputs. Modules in `scripts/lib/`:
  - `validator.ts`: zero-dependency JSON Schema validator (supported keyword subset only)
  - `consistency.ts`: cross-field rules (aspect ratios, safe zones, ranges, codecs, source references, raw HTML in notes)
  - `commands.ts`: FFmpeg, ImageMagick, Sharp and icon command generation from `export` fields
  - `render.ts`: Markdown docs, HTML snippets, manifest and `INDEX.md`
  - `types.ts`: TypeScript mirror of the schemas
  - `util.ts`: shared helpers (ratios, percentages, formatting)
- Generated, never edit by hand: `docs/**`, `presets/**`, `INDEX.md`.

## Commands

- `npm run build`: validate and regenerate all generated files.
- `npm run check`: validate and fail if generated files are stale (CI).

Node.js 22.18 or newer runs the `.ts` files directly. There are no dependencies and no network access is needed; do not add dependencies without asking.

## Rules for editing

1. **Edit JSON, never generated files.** Update the spec (or the schema/generator when the structure must change) and run `npm run build`.
2. **Keep schema, types and validator in sync.** A schema change must be mirrored in `scripts/lib/types.ts`. The validator rejects unsupported keywords; implement a keyword in `validator.ts` before using it.
3. **Cite every value.** Each format or asset lists `source_ids`. Use `kind` (`official`, `help-center`, `empirical`, `community`) honestly, set `basis` on loudness and safe zones, and record conflicting sources in `notes`. Never invent numbers; if no reliable source exists, leave the field out and add a note.
4. **Limits vs export.** `limits` holds hard platform limits; `export` holds the recommended encode target that drives the generated presets. Live streams use `delivery: "live"` with `flv` + `cbr`; multi-size image assets use `variants`.
5. **Pixels only for safe zones.** Store insets in pixels against a `reference` size; the build derives percentages.
6. **Markdown-safe notes.** Wrap placeholders such as `<username>` or any HTML in backticks; the build rejects bare tags.
7. **English only, no emoji** in code, specs and docs. Keep generated docs compact; they are loaded into agent context.
8. **Keep context lean.** Read only the relevant schema, the target spec and the generator module you are changing.

## Workflow

1. Edit the spec, schema or generator.
2. Run `npm run build` and fix every validation or consistency error.
3. Inspect `git status` and `git diff` to confirm the change, including regenerated files, is scoped to the request.
