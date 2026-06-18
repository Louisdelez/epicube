# Versioning

Epicube follows **[Semantic Versioning 2.0.0](https://semver.org/)** (`MAJOR.MINOR.PATCH`):

- **MAJOR** — incompatible changes (save-breaking game changes, Minecraft version bumps that drop compatibility, breaking API changes).
- **MINOR** — new features, backward-compatible (a new block, a new game tab, a new language).
- **PATCH** — backward-compatible bug fixes and polish.

## Two levels: components & releases

Epicube is a monorepo of independent components. Each is versioned **on its own**, and the repository ships **unified releases** that snapshot a coherent set of component versions.

### Component versions

| Component | Path | Version | Git tag |
| --- | --- | --- | --- |
| Aegis | `mods/aegis` | 1.1.0 | `aegis-v1.1.0` |
| Cargo | `mods/cargo` | 1.0.0 | `cargo-v1.0.0` |
| Revenant | `mods/revenant` | 1.0.0 | `revenant-v1.0.0` |
| Auction House | `mods/auction-house` | 1.0.2 | `auction-house-v1.0.2` |
| Gestion (web game) | `web/gestion` | 1.0.0 | `gestion-v1.0.0` |
| Website | `web/site` | 1.0.0 | `site-v1.0.0` |

> A mod's version is the single source of truth in its `gradle.properties` (`mod_version`) / `fabric.mod.json`. The web components carry their version in `package.json` (front-end) and this table.

### Unified releases

The whole repository is tagged `vMAJOR.MINOR.PATCH` (e.g. **`v1.0.0`**) whenever a coherent set of components is shipped together. The mapping release → component versions is recorded in [`CHANGELOG.md`](../CHANGELOG.md).

## Git tags

```bash
# Unified release
git tag -a v1.0.0 -m "Epicube v1.0.0"

# Per-component release (bumping only one mod)
git tag -a aegis-v1.1.0 -m "Aegis 1.1.0 — <summary>"

git push --tags
```

## Commit convention

Commits follow **[Conventional Commits](https://www.conventionalcommits.org/)** so history is scannable and changelogs can be generated:

```
<type>(<scope>): <subject>
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `perf`, `chore`, `i18n`, `build`.
**Scopes:** `aegis`, `cargo`, `revenant`, `auction-house`, `gestion`, `site`, `docs`, `repo`.

Examples:

```
feat(aegis): add solar surplus charging to batteries
fix(cargo): clamp depot chest radius to 6
i18n(site): add German, Spanish and Italian translations
docs(repo): write the full documentation tree
```

## Bumping a version — checklist

1. Update the version (`gradle.properties` for a mod, `package.json` for web).
2. Add a section to [`CHANGELOG.md`](../CHANGELOG.md).
3. Commit with a Conventional Commit message.
4. Tag (`<component>-vX.Y.Z`, and `vX.Y.Z` if it's a unified release).
5. `git push && git push --tags`.
