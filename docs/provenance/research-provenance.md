# Research Provenance

Record of the supplied research pack and its provenance categories. The pack is internal
documentation and not redistributed source artwork.

## Supplied archive

| Item | Value |
|---|---|
| Archive | `anatomy-of-time-research-v2.zip` (ignored, not committed) |
| Edition | Research edition 27 December 2026, revision 2 |
| Integrated | W01, 2026-12-27 |
| Location | `docs/research/horology/` (15 numbered docs + `PACK-README.md`), `reference-data/` (4 datasets) |
| Handling | Copied verbatim; Prettier ignores both directories; no reformatting |
| Source PDFs / screenshots | Not redistributed in the archive or committed here |

## Provenance categories used throughout

1. **manufacturer** — published by ETA (S01 official product page; S02 2025 technical
   communication, primary; S03 2014 technical guide, secondary for silhouettes/assembly).
2. **independent_measurement** — S04 (Watchmaking.io, 21 Feb 2022) sample data: tooth counts and
   outside diameters. Not factory tolerances; worn sample; outside ≠ pitch diameter.
3. **derived** — arithmetic from the above with stated assumptions (ratios, rates, budget).
4. **educational_approximation** — explicitly labelled model choice (normalised energy budget,
   equal 12° escape half-steps, oscillator factors, schematic geometry).
5. **unknown** — `null`, never fabricated.

## Source register

Full source list S01–S21 with access status and limitations:
`docs/research/horology/13-source-register.md`. Uploaded-evidence review:
`14-uploaded-evidence-review.md`.

Licensing notes: public access is not an asset licence. ETA manuals (especially the 2014 CW21
use-only copy) are service references — do not copy their artwork or prose into the website.
Study references (Ciechanowski, Horopedia, FHH, AWCI, Witschi, etc.) are for understanding, not
reproduction. The project produces original illustrations and its own explanation text.

## Verification performed in W01

- JSON validity and schema sanity for the 4 datasets.
- Independent arithmetic verification of all nominal/oscillator fixtures (see
  `docs/verification/w01/calculation-verification.md`).
- 18 measurement rows and 42 crosswalk entries inspected; module consistency checked.
- Conflicts examined and documented in `docs/verification/w01/research-integration-report.md`.

## Gaps

Unresolved evidence requests are tracked in
`docs/verification/w01/unresolved-questions.md`. No new external research was undertaken in W01;
none of the gaps blocks the schematic educational model.
