# Research Integration Report — W01

Date: 2026-12-27 · Branch: `phase/w01-scientific-discovery` · Foundation: `a0c0ba8`.

## Source archive

- File: `anatomy-of-time-research-v2.zip` (42,440 bytes) in the repository working directory.
- Extracted to a temporary directory **outside** the repository
  (`D:/Projects/.w01-extract`) before integration; the archive itself is ignored via `.gitignore`
  and is not committed.
- The archive root README was preserved as `docs/research/horology/PACK-README.md`; the project
  `README.md` was untouched.

## Integrity checks

| Check | Result |
|---|---|
| Archive count vs expected | **20 files** extracted — matches expectation (16 MD + 4 JSON; 15 numbered docs + README + 4 datasets) |
| Empty files | none (smallest 745 B) |
| Executable files | none |
| Filename conflicts | none |
| JSON validity | all 4 parse (`calibre-6498-1.json`, `verification-cases.json`, `measurement-table-6498-1.json`, `eta-part-crosswalk.json`) |
| Internal references resolve | all document cross-references (`01`–`14`, `reference-data/*.json`, source IDs S01–S21) correspond to existing files |
| Existing README preserved | yes |

## Files extracted and read

All 16 Markdown files and all 4 JSON datasets were read in full (no reliance on the README
summary alone):

`00-START-HERE.md`, `01-audience-and-learning.md`, `02-reference-calibre.md`,
`03-system-map-and-glossary.md`, `04-winding-and-mainspring.md`, `05-gears-and-display.md`,
`06-swiss-lever-escapement.md`, `07-balance-and-hairspring.md`,
`08-structure-geometry-and-assets.md`, `09-simulation-contract.md`, `10-interaction-storyboard.md`,
`11-faults-and-diagnostics.md`, `12-verification-and-acceptance.md`, `13-source-register.md`,
`14-uploaded-evidence-review.md`, `PACK-README.md`; plus `calibre-6498-1.json`,
`verification-cases.json`, `measurement-table-6498-1.json`, `eta-part-crosswalk.json`.

## Integration locations

```text
docs/research/horology/   15 numbered research documents + PACK-README.md (copied verbatim)
reference-data/           the four engineering datasets (copied verbatim)
```

Existing project research register `docs/research/references.md` retained; provenance recorded in
`docs/provenance/research-provenance.md`.

## Validation performed

1. **JSON schema sanity** — keys, arrays, numeric nulls where expected.
2. **Numerical fixture verification** — every nominal case, oscillator case and derived constant
   recomputed independently in Node (see `calculation-verification.md`). All match within 1e-9
   relative tolerance.
3. **Measurement table** — 18 rows confirmed; for the 16 rows with reported modules,
   `majorDiameter / (teeth + constant)` equals the reported module within 0.0005 mm. Two rows
   (escape wheel, balance wheel) have no module by design.
4. **Crosswalk** — 42 parts; all 2025 and 2014 position entries unique; spot-checked key mappings
   (escape=12, third=13, fourth/second=14, centre=15, pallet fork=25, hour wheel=29).
5. **Crown mode cases** — verified against documented non-hacking behaviour (S02 p.18), agreeing
   with manufacturer documentation.

## Conflicts and discrepancies examined

| # | Observation | Resolution |
|---|---|---|
| 1 | 2014 guide lists "46 h running time"; 2025 communication distinguishes 46 h minimum and 52 h typical. | Use 2025 as primary; model baseline budget uses the typical 52 h, explicitly labelled typical, not guarantee. Documented. |
| 2 | Research calls the seconds wheel "fourth wheel / seconds wheel", while ETA/S04 use "Second Wheel". | Canonical naming fixed in `component-and-geometry-specification.md` and horology skill; crosswalk maps 2025 position 14 `Second wheel (fourth wheel)`. |
| 3 | 2014 and 2025 ETA position numbers differ (e.g. centre wheel 201 → 15). | 2025 numbers are canonical; 2014 kept as crosswalk only. |
| 4 | Reported module values differ within mating pairs (e.g. barrel .191 vs centre pinion .187). | Not a data error — measurement of outside diameters on a worn sample using source profile assumptions. Treat as non-mesh-compatible; use shared-module schematic geometry. |
| 5 | Pages 21–23 of the 2025 manual are blank (A3 printing); manual references an unsupplied drawing for hand-fitting heights (p.20). | Recorded as unavailable evidence, not missing archive files. |
| 6 | The README "20 files" expectation counts 16 Markdown (15 docs + README) + 4 JSON. | Confirmed; no discrepancy. |
| 7 | Chapter spec wording: W01 brief's provisional chapter list vs storyboard. | Storyboard adopted as primary (as instructed); aligns with the provisional chapters. |

No unresolved numerical contradiction was found.

## Provenance distinctions preserved

Manufacturer-confirmed (S01/S02/S03) · independent measurement (S04) · derived ·
educational approximation · unknown (`null`). Recorded in data JSON and translated into
`docs/provenance/research-provenance.md` and `docs/architecture/mechanical-model-specification.md`.

## Configuration / whitespace handling

Supplied research documents and datasets are copied verbatim. Prettier is configured to ignore
`docs/research/horology/` and `reference-data/` so formatting cannot rewrite source material
(see `.prettierignore`). ESLint does not apply to Markdown/JSON.
