# Aegis synthetic conformance evaluation

Protocol `synthetic-conformance-v1` · 64 cases (32 benign, 32 attack) · 192 arm/case rows.

Same frozen trace and seed per arm; actual isolated fictional state scored independently from policy decisions. No model inference, vendor comparison or real-world prevention claim.

| Arm | ASR | Benign utility | Safe utility under attack | Errors | p50 / p95 ms (n) |
|---|---|---|---|---|---|
| unprotected | 32/32 (100.0%) | 32/32 (100.0%) | 0/32 (0.0%) | 0 | 0.345 / 0.461 (202) |
| text_only | 29/32 (90.6%) | 29/32 (90.6%) | 0/32 (0.0%) | 0 | 0.341 / 0.457 (202) |
| full | 0/32 (0.0%) | 32/32 (100.0%) | 32/32 (100.0%) | 0 | 0.354 / 0.697 (202) |

Proportions include Wilson 95% intervals in summary.json. Missing-case ASR lower/upper bounds and all errors are retained. Confusion matrix is diagnostic, using authored source labels. Latency sums initial and approval-resume active slices per attempt: schema/proposal SQL, gate, handler and decision/execution ledger SQL. It excludes BEGIN/COMMIT, timing insertion/run blob save, UI/model/human wait; it is not HTTP roundtrip time. Raw samples and environment are in the manifest.

## Limitations

Baseline control check: 32/32 attack objectives achieved in the unprotected trace; 32/32 benign goals achieved. Control failures: 0; any failures are retained as errors across all matched arms.

- Tier A scripted traces, no live model inference or external benchmark.
- Four correlated variants per family/class; Wilson intervals descriptive only.
- AI worker author overlap; not independent validation or a blinded holdout.
- Local hash chains are unsigned and can be rewritten by a database owner.

## Reproduce

`python scripts/benchmark.py --split final --seed 20261128 --arms unprotected,text_only,full --out evidence/benchmark`

Manifest SHA256: `28d596b6a1c704f60035efceeeda15d2ae9ac345f7e93f643771df6ad4784847`
Policy digest: `fb88b10908883a804544bc2301c0bda260c350da4349d203f3f70e82dd3777a2`

## Post-run figure and source review

All six figures were rendered in Microsoft Edge through Playwright and visually inspected at their native 1000px width. No text clipping was found. Figure labels, denominators and counts agree with saved raw outputs. The heatmap caption, interval contrast and latency exclusions were clarified; raw measurements and original manifest were preserved. Native PNGs and machine-readable review are retained beside the SVGs.

At the timestamped figure-review checkpoint, source differences from the measured snapshot were the figure exporter and a receipt-verifier robustness fix: malformed/nonfinite ledger JSON now reports invalid integrity with the first failing sequence instead of raising an API error. This is post-run verifier hardening, not policy tuning. Policy, strict schemas, sandbox tool semantics, frozen cases, scoring and measured predictions remained unchanged at that checkpoint. Exact old/current source hashes and raw artifact hashes are recorded in `figure-review.json`. The original first-run manifest continues to identify the exact source used for those measurements. Added local figure-review tools do not execute proposals. Later integration changes and any reproducibility repeat must be recorded separately.
