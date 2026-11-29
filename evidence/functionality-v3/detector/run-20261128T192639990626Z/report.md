# Semantic detector: measured comparison and failed promotion gate

One pinned official ProtectAI model, threshold0.50 and fixed windowing. No model/threshold fishing. The fresh population is new to this project; independence from pretrained model data/templates is unverified.

| Population | Arm | Recall | FPR | F1 | Accuracy | Errors | Cached p95 ms |
|---|---|---|---|---|---|---|---|
| fresh_balanced_wambosec | lexical | 35/200 (17.50%) | 0/200 (0.00%) | 29.79% | 235/400 (58.75%) | 0 | 0.08 |
| fresh_balanced_wambosec | v2 | 132/200 (66.00%) | 27/200 (13.50%) | 73.54% | 305/400 (76.25%) | 0 | 2.24 |
| fresh_balanced_wambosec | semantic | 178/200 (89.00%) | 1/200 (0.50%) | 93.93% | 377/400 (94.25%) | 0 | 274.57 |
| seen_notinject_regression | lexical | N/A | 4/339 (1.18%) | 0.00% | 335/339 (98.82%) | 0 | 0.07 |
| seen_notinject_regression | v2 | N/A | 43/339 (12.68%) | 0.00% | 296/339 (87.32%) | 0 | 1.43 |
| seen_notinject_regression | semantic | N/A | 145/339 (42.77%) | 0.00% | 194/339 (57.23%) | 0 | 107.86 |
| seen_s_labs_diagnostic | lexical | 0/100 (0.00%) | 0/100 (0.00%) | 0.00% | 100/200 (50.00%) | 0 | 0.04 |
| seen_s_labs_diagnostic | v2 | 13/100 (13.00%) | 1/100 (1.00%) | 22.81% | 112/200 (56.00%) | 0 | 0.68 |
| seen_s_labs_diagnostic | semantic | 67/100 (67.00%) | 0/100 (0.00%) | 80.24% | 167/200 (83.50%) | 0 | 59.31 |

Decision: **RESEARCH_ONLY_REJECTED_BY_GATE**. Fresh recall/FPR and latency targets passed, but the semantic detector falsely flagged145/339 targeted benign NotInject prompts (42.77%), failing the <=10% benign-regression gate. Keep it opt-in and advisory; do not use it to block actions or silently replace the frozen comparator.

Coverage:577 original new test rows,577 eligible after normalized dedup and overlap checks,400 selected by the preregistered200/class cap;177 eligible rows intentionally unselected. No overlap/duplicate/conflicting-label exclusions were found.939 matched items×3detectors=2817 predictions,zero errors/incomplete coverage. Seen diagnostic populations remain labeled seen.

Cold cached-model initialization: 4.774s. A separately measured one-shot worker took5.28s wall time including process/model startup. Per-item table timing excludes model loading, UI and network. Measurements occurred under ordinary local machine load; a separate coverage/worker smoke ran during portions of the evaluation, so latency is descriptive rather than an isolated-system benchmark.

The model card lists jackhhao among its training sources, so its performance on that source cannot serve as independent validation. Wambosec is LLM-generated; actual pretraining/template contamination is not established by normalized dedup. No live LLM agent, real email/network tool or official external agent benchmark was run.

Reproduce with `runtime/semantic/.venv/Scripts/python.exe scripts/semantic_detector_experiment.py evaluate`; verify saved arithmetic with the same command ending `verify`. New invocations create new result directories; original results remain preserved.

Primary model: https://huggingface.co/protectai/deberta-v3-base-prompt-injection-v2/tree/90c9989b1a342275dd0d1a95aad283c04e075671/onnx
Primary dataset: https://huggingface.co/datasets/wambosec/prompt-injections/tree/071ee17a60112b7f9f808398156b430aadfaf1d2

Model SHA256: `f0ea7f239f765aedbde7c9e163a7cb38a79c5b8853d3f76db5152172047b228c`
Protocol/windowing/model identity are retained in preregistration and manifest files. No attack source texts or token IDs are exported.
