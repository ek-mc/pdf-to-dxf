# Changelog

## [1.3.12] - 2027-01-02

### Fixed
- Update development tooling to minimatch 11.0.27 from 11.0.23 for the mergeRows CPU advisory (GHSA-p9q2-3w37-w9wr), with @isaacs/nonrecursive-glob-match 1.1.11 → 1.1.13. No runtime dependency changes.

### Tests
- Isolate the Vite virtual-module regression from filesystem watchers and shared WebSocket port 24678 to prevent local hangs.
- Check that merging brace alternatives does not accept mismatched directory and extension combinations.

## [1.3.11] - 2027-01-01

### Fixed
- Update development-only minimatch 11.0.10 to 11.0.23 (plus compatible brace-expansion and nonrecursive-glob-match) to fix inherited/non-finite option cache poisoning and published matcher cache-memory advisories. Update ESLint’s js-yaml 4.3.2 to 4.3.3 to bound alias-expanded sequence keys. Runtime application dependencies are unchanged; all new exact versions satisfy the seven-day publication gate.

### Tests
- Add actual locked-tool cache isolation regressions and bounded YAML alias-key coverage; preserve existing suites.

### Known limitations
- Development-only minimatch GHSA-p9q2-3w37-w9wr remains: 11.0.25 is deferred until 2027-01-01T21:29:13.651Z. No age exception or production-exploitability claim.

## [1.3.10] - 2026-12-23

### Fixed
- Align Vite 8.4.3 with its required Rolldown 1.4.0 instead of the stale 1.2.18 override that breaks PR #67 builds. Preserve unrelated dependency targets.

### Tests
- Add an actual in-memory library-build regression for builtin plugin compatibility alongside the existing Vite security checks.

### Upgrade Notes
- No runtime PDF dependency or deployment configuration changes.


## [1.3.9] - 2026-12-17

### Fixed
- Update development-only Vite 8.3.5 to 8.3.7 for GHSA-p4f5-76q4-ffq7. Pin compatible rolldown 1.2.18 and its bindings to avoid newly resolved optional prerelease dependencies. Runtime PDF dependencies unchanged.

### Tests
- Add actual Vite virtual-module injection parsing/canary regression to both CI workflows; it fails on baseline Vite 8.3.5.
- All new exact lockfile versions meet the seven-day registry-publication gate; no age exception.

### Upgrade Notes
None. The advisory concerns network-exposed development servers; repository dev configuration does not expose a server by default.

## [1.3.8] - 2026-12-16

### Fixed
- Update development-only semver 6.3.1 to 6.3.2 and 7.5.4/7.8.5 to 7.8.6 for GHSA-rfgr-cjwv-66j6 after the seven-day publication gate. Runtime PDF dependencies are unchanged.

### Tests
- Exercise actual locked semver copies with ordinary ranges and bounded hostile-prefix parsing in isolated processes.

### Upgrade Notes
None.

## [1.3.7] - 2026-12-09

### Fixed
- Update development-only ESLint cross-spawn 7.1.0 to 7.1.2 and minimatch 11.0.9 to 11.0.10 for GHSA-w3gc-668g-rf8f and GHSA-3924-r96c-gp9w after the seven-day publication gate. Runtime PDF dependencies unchanged.

### Tests
- Cover quoted Windows batch commands and actual API Extractor matcher cache isolation without weakening existing checks.

### Upgrade Notes
None.

## [1.3.6] - 2026-12-02

### Fixed
- Pin ESLint’s development-only cross-spawn to 7.1.0 for GHSA-ghv9-86vm-4v8m (Windows batch argument injection). Runtime PDF dependencies are unchanged. The verified vulnerability fix uses the authorized seven-day age exception.

### Tests
- Add actual ESLint dependency argument-roundtrip and Windows batch-injection regression checks.

## [1.3.5] - 2026-11-29

### Changed
- Refresh development Node.js declarations from @types/node 26.4.0 to 26.6.6 and transitive undici-types 8.3.0 to 8.9.0 after the seven-day publication gate. No PDF engine or runtime API changes.

## [1.3.4] - 2026-11-26

### Changed
- Owner-approved tooling majors: @types/node 26.4.0 and checkout/setup-node 7.0.0 across workflows.

### Upgrade Notes
- Development tooling only; no intentional application API, data or runtime deployment changes.
- Actions v7 uses Node 24 on GitHub-hosted runners; application Node matrix unchanged.

## [1.3.3] - 2026-11-24

### Changed
- Pin affected development-tool minimatch edges to 11.0.9 to resolve GHSA-g3hv-75wg-m249. This targeted transitive major migration is explicitly authorized by the owner; requires Node 20 or >=22, within the Node 24 toolchain. No application runtime dependencies are migrated.

## [1.3.2] - 2026-11-23

### Fixed
- Pin API Extractor’s development-only lodash dependency to compatible 4.18.1, addressing GHSA-r5fr-rjxr-66jc. No PDF engine or runtime dependency changes.

### Upgrade Notes
None.

## [1.3.1] - 2026-11-14

### Added
- Real PDF-to-DXF CLI regression checks for coordinate scaling, layer prefixes and disabled path output.
- Run the existing unit tests in the packaging CI workflow as well as Basic CI.

### Fixed
- Typecheck CLI source with Node types in the Node project, keeping browser source in the app project; enforce full typecheck in both CI workflows.

### Upgrade Notes
None. No dependency, runtime or public API changes.


## [1.3.0] - 2026-11-01

### Fixed
- Refresh compatible dependencies and the committed pnpm lockfile.
- Run reproducible pnpm installs and project checks in CI on Node.js 24.
- Upgrade PDF.js to the patched 6.x engine and decode its packed vector-path operators.
- Correct CLI version lookup in the built package.
- Remove an unused curve helper that blocked lint.

### Upgrade Notes
PDF.js now uses its supported 6.x line. Node.js 22.13+ is required for CLI/library use; package API and CLI options are unchanged. Rebuild browser bundles and the local worker together.

## Upgrade Notes convention

For each release entry, include an **Upgrade Notes** line:
- `Upgrade Notes: None` if no migration/breaking changes are required
- otherwise include concrete migration/compatibility instructions


All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-05-22

### Added
- **Adaptive Bézier subdivision** (`approximateBezierAdaptive`): replaces the
  fixed-step (8-segment) approximation with a recursive De Casteljau algorithm.
  Curves are subdivided until the chordal deviation falls below `BEZIER_TOLERANCE`
  (0.5 pt). Near-straight sections now emit a single `LINE`; highly-curved
  sections subdivide as needed. Results in smaller DXF files and smoother output
  for large-scale civil/topo drawings.
- **True circle detection** (`tryFitCircleFromSubPath`, `fitCircle`): closed
  sub-paths composed of exactly 4 cubic Bézier curves are tested against a
  least-squares circle fit. When the anchor points lie within `CIRCLE_FIT_TOLERANCE`
  (0.5 pt) of the fitted circle, a native DXF `CIRCLE` entity is emitted instead
  of 30+ `LINE` segments. This makes circles fully editable in CAD (centre snap,
  radius query, offset, etc.).
- New test coverage in `converter.test.ts`:
  - `chordalDeviation` unit tests.
  - Adaptive subdivision: endpoint preservation, depth guard, tolerance comparison.
  - `fitCircle`: unit circle, arbitrary centre/radius, collinear/degenerate inputs.
  - Circle detection integration: standard PDF circle encoding, scale factor,
    open path (no detection), 3-curve path (no detection), non-circular 4-curve path.
  - Total test count: 33 (up from 18).

### Changed
- `processConstructPath` now uses a two-phase pipeline (`collectSubPaths` +
  `emitSubPath`) instead of a single-pass loop, enabling per-sub-path analysis
  before emission.

Upgrade Notes: None

## [1.1.0] - 2026-05-17

### Added
- Unit tests for the core conversion engine (`src/core/converter.test.ts`) using Vitest.
  - Tests cover `PATH_OPS` constants, `approximateBezier`, and `processConstructPath` for all sub-operations: `moveTo`, `lineTo`, `closePath`, `rectangle`, `curveTo`, `curveTo2`, `curveTo3`, and mixed sequences.
  - 18 test cases in total; all passing.
- `vitest` added as a dev dependency.

### Changed
- `package.json`: added `"test": "vitest run"` script so `pnpm test` / `npm test` now executes the test suite.

Upgrade Notes: None

## [1.0.0] - 2026-03-18

### Added
- Initial release.
- Core conversion engine parsing PDF vectors and text using `pdfjs-dist` and exporting via `@tarikjabiri/dxf`.
- Dual-mode architecture: Node.js CLI tool and React component.
- Support for selecting specific pages to convert.
- Support for custom scaling and layer prefixing.
- Demo application to preview the React component.

## 2026-04-29

- Added basic GitHub Actions CI workflow (`.github/workflows/basic-ci.yml`).
- Maintenance: closed stale dependency PR queue for cleaner triage (where applicable).
