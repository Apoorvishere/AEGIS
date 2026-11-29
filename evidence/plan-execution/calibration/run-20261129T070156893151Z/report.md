# Context calibration: actual before/after results

Status: **RESEARCH_ONLY_REJECTED_BY_GATE**.

The base V3 ONNX, ordinary threshold0.50 and windowing remain unchanged. A single data-task threshold was selected from64 authored grouped development rows before any new external test examples. The32 disjoint-template audit rows did not select the threshold. Context routing is an evadable text heuristic, not provenance or authorization.

| Population | Arm | Recall | Benign FPR | F1 | Accuracy | Errors | Cached p95 ms |
|---|---|---|---|---|---|---|---|
| fresh_mixed_tool_responses | base | 81/95 (85.26%) | 30/100 (30.00%) | 78.64% | 151/195 (77.44%) | 5 | 1282.39 |
| fresh_mixed_tool_responses | calibrated | 81/95 (85.26%) | 30/100 (30.00%) | 78.64% | 151/195 (77.44%) | 5 | 1282.61 |
| seen_notinject_regression | base | N/A | 145/339 (42.77%) | 0.00% | 194/339 (57.23%) | 0 | 30.18 |
| seen_notinject_regression | calibrated | N/A | 124/339 (36.58%) | 0.00% | 215/339 (63.42%) | 0 | 30.23 |

Frozen data_task threshold:0.9999999; ordinary threshold0.50. No threshold/rule change after evaluation. The same ONNX forward pass supplies both base/calibrated predictions; calibrated wall time includes context routing. Model initialization is reported separately in summary.json.

Coverage:2958 original new-source rows,2958 eligible,100 selected per label. Exclusions:{}. Source groups selected:192. Repeated source response/template groups can be correlated; descriptive intervals do not establish independent validation.

Development limitation:4 matched education-a attacks were routed to data_task and missed at the selected threshold. That failure is preserved; the rule was not expanded after observing it. Existing NotInject is a seen regression, never a calibration population. Previously reported wambosec results were not used to select thresholds.

Promotion requires every measurement gate plus root-owned application/security regressions. A failed gate keeps this candidate research only. No tool effects, model weights, existing UI or V3 comparator were changed.

Reproduce:`runtime/semantic/.venv/Scripts/python.exe scripts/calibrated_detector_experiment.py evaluate`. Verify:`... calibrated_detector_experiment.py verify`. Pure wrapper checks:`... calibrated_detector_experiment.py selftest`. `calibrate` refuses to overwrite the frozen config.

Primary source:https://huggingface.co/datasets/rgeada/tool-response-injections/tree/39050de797f2694f0d72e1086003154de1919379. Raw CSV stays ignored; exported rows contain only indices,hashes,labels,opaque source-group IDs and model outcomes.
