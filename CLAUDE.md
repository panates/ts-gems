## Package

`ts-gems` is a library published to npm. It is a single package managed by rman 2 (`.rmanrc.yml`
extends `@panates/rman-preset`) and installed with pnpm.

- Sources are `src/*.ts`. Most modules hold only types; `src/index.ts` also holds the runtime cast
  helpers (`asPartial` and the like). `rman build` compiles them with `tsconfig-build.json` into
  `build/`, copies `README.md` and `LICENSE` there, and `rman publish` publishes `build/`. The
  `.js` files tsc writes for type-only sources are deleted after the build (`.rmanrc.yml`), so the
  package holds the `.d.ts` files and `index.js` only.
  The source `package.json` stays `"private": true`; rman drops it from the published manifest.
- Helper types such as `DeeperPartialTuple` and `JsonType` are exported on purpose. Until 4.0.4 the
  sources were hand-written `.d.ts` files, where every top-level declaration is exported, so
  removing the `export` would break anyone who imports them.
- The specs assert types. Mocha runs them through swc, which does not type-check, so the real test
  is `pnpm run typecheck`, which CI also runs. It compiles the specs twice: with
  `test/tsconfig.json` and with `test/tsconfig-nostrict.json` (strictNullChecks off).
- With strictNullChecks off `null` extends `undefined`, so `Exclude<T, undefined>` also removes
  `null`. Use `ExcludeUndefined` (`src/helpers.ts`) to drop `undefined` from a property type.
- Versions are not bumped by hand: the release on `main` bumps them from the Conventional Commits.

## Handoff notes

A handoff note between sessions goes to `.claude/local/handoff.md` (git-ignored); a new session reads it first.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

## API docs baseline (docs/api.md, docs/api/*.md)

`docs/api.md` starts with an HTML comment block (`docs-baseline`) recording the git commit,
package version, and date the API docs were last verified against source - see that block for
the exact format and the `git diff <commit>..HEAD -- src/` command it documents.

Rules:
- Whenever you write or update these API docs, record (or update) that baseline block with the
  commit you verified against - so a later session can diff from a known point instead of
  re-reading everything from scratch.
- Before trusting/updating the docs, diff `src/` (and `test/**/*.spec.ts` for examples) between
  the recorded commit and `HEAD` to see what actually changed, then update only the affected
  doc section(s) - don't regenerate everything unless the diff is broad enough to warrant it.
- After updating, bump `git-commit`/`package-version`/`date` in the baseline block to the new
  `HEAD` (only once the docs are verified accurate as of that commit).
