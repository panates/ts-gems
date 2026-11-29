# Changelog
<!-- rman:documented-up-to 2dc050faf50418f60694c055a482a0d448884286 -->

## v4.0.6 (2026-11-29)

### 🐛 Bug Fixes

- Keep properties typed null when strictNullChecks is off (a68ec43)
- Keep a property typed null as it is in Deeper types (a8a115e)

---

## v4.0.5 (2026-11-28)

### 📚 Documentation

- Add issue templates, CHANGELOG and CODE_OF_CONDUCT, describe the package layout (74d94bb)

### 📦 Build System

- Publish only the declarations and index.js, without docs/ (fb8793a)

### 🤖 Continuous Integration

- Accept pull requests into main from dev only (f8f6e7e)
- Release with node-release v2 and npm Trusted Publishing (ce2b0d7)
- Use the v3 release and test workflows (6750360)

### 🧹 Chores

- Add SECURITY.md and declare workflow job permissions (b3c5c9d)
- Share Claude Code settings and name the handoff note location (9838f5a)
- Require Node.js 22 and complete .gitignore (4da007a)
- Move to rman 2 and pnpm, and build src/ into build/ (7388c9a)

### 🎨 Code Style

- Format .c8rc.json (1063434)
