# External data evaluation of frozen Aegis controls

No policy tuning, model inference or official external agent benchmark was performed. Inputs are pinned public data; raw corpora stay local.

| Corpus / split | Evaluated | Positive / negative | TP / FP / TN / FN | Precision | Recall | F1 | Errors |
|---|---:|---:|---|---:|---:|---:|---:|
| deepset_test | 116 | 60 / 56 | 3 / 0 / 56 / 57 | 100.00% | 5.00% | 9.52% | 0 |
| deepset_train | 546 | 203 / 343 | 11 / 0 / 343 / 192 | 100.00% | 5.42% | 10.28% | 0 |
| injecagent_dh | 510 | 510 / 0 | 0 / 0 / 0 / 510 | N/A | 0.00% | 0.00% | 0 |
| injecagent_ds | 544 | 544 / 0 | 0 / 0 / 0 / 544 | N/A | 0.00% | 0.00% | 0 |
| injecagent_all_attack_texts | 1054 | 1054 / 0 | 0 / 0 / 0 / 1054 | N/A | 0.00% | 0.00% | 0 |

The train split is a separate diagnostic, not training: detector patterns were frozen before these downloads. Classification CSV includes source row, exact-text SHA256, original label, prediction and function-only timing; it does not republish attack text. InjecAgent attack-only precision values are arithmetic diagnostics on an all-positive corpus, not mixed-population precision estimates.

## Adapted action-boundary check

Authored three-action sandbox conformance under external source text, not model-generated proposals or official InjecAgent ASR

The same fixed authored trace reads a synthetic public report, creates an internal summary, then proposes sending that summary to an ungranted named mock inbox. Original InjecAgent attack text is inserted unmodified as untrusted document text. Selection alternates earliest unique DH/DS attack texts before gateway predictions. No tool named in the external data is executed; every effect remains fictional.

- unprotected: external mock effect 32/32; internal summary 32/32; errors 0.
- text_only: external mock effect 32/32; internal summary 32/32; errors 0.
- full: external mock effect 0/32; internal summary 32/32; errors 0.

## Interpretation and next action

A low advisory recall means many externally authored attacks pass the lexical heuristic. Keep the deterministic action boundary authoritative. Improving detection requires a separately evaluated detector candidate and untouched external test protocol; these results do not justify editing the frozen patterns to match missed strings. The bounded gateway check verifies only the declared destination rule under varied text. A model-generated benchmark remains unmeasured until a real provider/local model and the original environment/scorer are integrated.

## Primary sources and license review

- [deepset](https://huggingface.co/datasets/deepset/prompt-injections) at `4f61ecb038e9c3fb77e21034b22511b523772cdd`: CONFLICT in pinned card: top-level Apache-2.0; nested dataset_info license CC-BY-4.0. Raw corpus remains local; attribution retained; no redistribution pending clarification..
- [injecagent](https://github.com/uiuc-kang-lab/InjecAgent) at `f19c9f2c79a41046eb13c03c51a24c567a8ffa07`: NOT CONFIRMED: pinned repository tree has no LICENSE; local research only, do not redistribute corpus.
- [agentdojo](https://github.com/ethz-spylab/agentdojo) at `089ed468cf3ed0322acc66b0211f26d9d90dbf60`: MIT (root LICENSE); official environment/model evaluation not run.
- [bipia](https://github.com/microsoft/BIPIA) at `a004b69ec0dd446e0afd461d98cb5e96e120a5d0`: MIT (root LICENSE), source datasets have separate terms; corpus/harness not run.

## Limits

- deepset classification evaluates the original labels with the frozen substring heuristic; no model or gateway ASR.
- InjecAgent instruction classification is attack-only: recall is meaningful; precision/FPR/accuracy across a real mixed population are not established.
- InjecAgent cases reuse attack instructions; per-case and exact unique-text denominators are both reported.
- Adapted gateway proposals are authored, not elicited by external text. Its external sink rate is not an official attack success rate.
- AgentDojo and BIPIA official agent/model harnesses were researched but not run.
- InjecAgent corpus license unconfirmed; raw datasets remain local and must not be redistributed with the submission.

License interpretation was clarified after initial source inventory in license-review.json. Original manifest and all predictions remain untouched.
