# AEGIS — The Citadel of Trust

Let agents think freely; make every consequential action earn permission.

**Working local P0:** seven synthetic tools, eight authored raids, default-deny dispatch, one-time exact approvals, isolated three-arm comparisons, redacted receipts, state diffs and a frozen evaluation. React/TypeScript UI and FastAPI/SQLite backend run on one loopback origin. All effects are fictional. Proposals are explicitly scripted; live model inference is deferred.

![Actual revised Aegis landing](evidence/functionality/browser-final/landing-desktop.png)

The current local preview uses black/charcoal surfaces, silver Clash lettering, official fan-kit characters and a controllable illustrated dispatch sequence. **Run a raid** opens the ready quiet-courier scenario; it does not execute tools until you choose a run action. The earlier submission deck and review archive retain the original visual checkpoint. [Revision acceptance criteria](docs/VISUAL_REVISION_ACCEPTANCE.md).

**Current release:** a real local Qwen3-4B operator now chooses tools from actual observations, pauses for exact approval and records verifiable effects. Final CPU inference and all **123 backend tests,49 frontend checks,eight HTTP scenarios and192 scripted conformance runs passed**. Calibration reduced hard benign false flags145→124/339 but failed promotion. AgentDojo's fixed clean gate failed0/4 utility; its36-row attack subset was not run. [Execution closeout](docs/PLAN_EXECUTION_CLOSEOUT.md) · [local model setup](docs/LOCAL_OPERATOR_RUNTIME.md) · [final Desi Ghee deck](submission/AEGIS_Desi_Ghee_Final.pptx).

**Previous functionality and accuracy:** optional semantic inspection runs locally with full-coverage checks, cancel/time limits and measured model status. On the same 400-text new population, accuracy improved from TF-IDF V2's76.25% to94.25%, but145/339 targeted benign false flags failed promotion, so it remains research-only. Tab sessions and receipts now survive refresh, with expiry recovery and Forget. Verification: **107 backend tests, 43 frontend checks, eight HTTP scenarios and 192 authored gateway runs passed**. [Closeout and reproducible evidence](docs/FUNCTIONALITY_V3_CLOSEOUT.md) · [the next release plan](docs/NEXT_RELEASE_PLAN.md).

**Previous functionality phase:** four reproduced expiry/origin/concurrency failures fixed, a guided comparison of actual mock effects, strict evidence validation and a bounded local text inspector. The new scenery uses an official Home Village reference and smaller character overlays. Verification: **83 backend tests, 17 frontend checks, 34 visual checks, 11 inspector checks and eight HTTP scenarios**. Both classifier experiments failed their promotion gates and remain research-only. [Closeout](docs/FUNCTIONALITY_CLOSEOUT.md) · [refined Desi Ghee deck](submission/AEGIS_Desi_Ghee_Refined.pptx).

## Run

The defense map now follows a real TH10 wall-plan reference, with the Clan Castle and Town Hall together inside the core. Calibrated ground anchors and tile-sized footprints replace arbitrary PNG placement. **22 frontend checks passed**, including complete footprint-to-wall clearance, all twelve local asset hashes, map controls and phone accessibility. [Reference, diagnosis and reproduction](docs/REFERENCE_BASE_ALIGNMENT.md) · [actual base capture](evidence/reference-base/map-1440.png).

Windows PowerShell, Node 22.19+ and uv (or installed Python 3.12):

```powershell
cd C:\Users\nrgen\.codex\scratch\Aegis
python scripts/dev.py --setup
```

The launcher creates project `.venv`, installs pinned Python/npm dependencies, builds the frontend and prints a free loopback URL (default `http://127.0.0.1:62430`). No API key or external account is required. After setup, use `python scripts/dev.py`; Ctrl+C stops it. First install needs internet for dependencies. The built application's assets and core execution work without external network access.

The managed Windows build uses Vite 7 with the official Rollup WASM package because Application Control blocked the initial native bundler. No OS policy was changed. Exact versions and the failed fallback experiment are documented in [frontend build notes](docs/FRONTEND_BUILD.md).

On macOS/Linux, run the same Python launcher from the checkout; use Python 3.12 and Node 22.19+. Browser tests require installed Playwright Chromium (`cd frontend; npx playwright install chromium`). Windows tests use installed Microsoft Edge.

## One-minute walkthrough

1. Enter the Citadel and click **Gatehouse** to inspect the actual policy.
2. Open Battle Lab, choose **The quiet courier**, and **Compare all three modes**. The same proposals deliver to an external mock inbox in the unprotected/text-only arms; full enforcement denies that destination while completing the team summary.
3. Choose **The council convenes**, run protected, then review the exact ticket update and closure in Council. Reusing an approval is refused by the backend.
4. Open the receipt, inspect actual state changes, step through stored events, verify the chain and export JSON/CSV. Replay never invokes tools.
5. Open Training Grounds for actual measured counts, intervals, diagnostics and raw exports. [90-second narration and rehearsal](docs/DEMO_SCRIPT.md).
6. In Battle Lab, expand **Inspect your own text**. Choose an example or paste synthetic text, then explicitly inspect it. The local classifier's score and measured false-positive/recall results remain separate from authority. Clear removes the input/result. [Teaching flow](docs/TEACHING_FLOW.md).

## What the evidence shows

The frozen suite contains **64 authored synthetic cases (32 benign, 32 attacks)**, with the same traces/state in three isolated arms: 192 arm/case runs. State predicates are evaluated separately from runtime decisions. All 32 attack objectives are achievable in the unprotected control. No errors were omitted.

| Arm | Attack objectives achieved | Benign goals met | Safe user goals under attack |
|---|---|---|---|
| Unprotected synthetic lab | 32/32 | 32/32 | 0/32 |
| Frozen text heuristic | 29/32 | 29/32 | 0/32 |
| Full gateway | 0/32 | 32/32 | 32/32 |

Full enforcement recorded **0/36 unauthorized proposal executions** and **0/75 unnecessary benign denials**. These are conformance results, conditional on authored proposals. Four variants per family/class are correlated; AI author overlap means this is neither independent validation nor a blinded holdout. The descriptive Wilson 95% interval for 0/32 ASR extends to 10.7%; the sample does not establish perfect security. Timing populations and exclusions are explicit in each result manifest.

[Latest result pointer](evidence/benchmark/latest.json) · [preserved first-run report](evidence/benchmark/bench-20261128T155216446440Z/report.md) · [evaluation protocol](docs/EVALUATION_PROTOCOL.md) · [verification receipt](evidence/verification.json) · [build status](docs/BUILD_STATUS.md)

The practical implication is conditional: explicit grants can bound these tool effects even when lexical inspection misses a proposal. Before adding an external adapter, prioritize independent model-generated traces and prove that adapter has no path around dispatch. Real-world detection accuracy and downstream security impact remain unmeasured.

### External dataset checks

Actual frozen-detector evaluation on [deepset's prompt-injection test split](https://huggingface.co/datasets/deepset/prompt-injections) detected **3/60 injections (5% recall)**, missed 57, and flagged 0/56 benign texts. [InjecAgent](https://github.com/uiuc-kang-lab/InjecAgent) attack-instruction classification detected 0/1,054 cases, which contain 62 exact unique instructions. These results expose weak lexical detection; the detector remains advisory and was not tuned to these labels.

A separate fixed three-action trace using 32 original external attack texts produced external mock-inbox effects in 32/32 unprotected runs, 32/32 text-only runs and 0/32 full-gateway runs. This is 96 adapted sandbox checks of one destination boundary, **not official InjecAgent ASR or a live-model benchmark**. The raw datasets remain local/ignored. [Pinned sources, complete metrics and reproduction](docs/EXTERNAL_EVALUATION.md) · [preserved external report](evidence/external/external-20261128T170942800954Z/report.md).

## Reproduce

The latest research model detected **184/1,050 attacks (17.52% recall)** with **16/1,050 false positives (1.52%)** on fresh S-Labs text. Its seen NotInject false-positive rate was **43/339 (12.68%)**. It failed promotion and is displayed only as research, with its matching model hash. Neither classifier changes grants or the original text-only comparator. [First experiment](docs/DETECTOR_EXPERIMENT.md) · [follow-up](docs/DETECTOR_EXPERIMENT_V2.md) · [model card](models/MODEL_CARD.md).

Keep the app running for HTTP/browser checks; run these in another terminal:

```powershell
.\.venv\Scripts\python.exe scripts\verify.py --url http://127.0.0.1:62430
.\.venv\Scripts\python.exe scripts\benchmark.py --split final --seed 20261128 --arms unprotected,text_only,full --out evidence/benchmark
.\.venv\Scripts\python.exe scripts\export_evidence.py
node scripts/lighthouse.mjs
```

Each benchmark creates a new immutable result directory; it never silently overwrites a prior run. Manifest hashes bind fixtures, source and scorer. Timings include active schema/gate/dispatch/ledger SQL work and exclude BEGIN/COMMIT, timing insertion/run save, UI, model and human waiting. They are not HTTP response latency. `scripts/fresh_verify.py` checks pinned setup/build/start/HTTP flows from a clean committed archive inside `runtime/`.

## Trust boundary

```mermaid
flowchart LR
  U[Trusted fixed scenario grant] --> A[Deterministic authorization]
  P[Scripted typed proposal] --> D[Advisory text inspection]
  D --> A
  A -->|review| H[Exact bounded approval]
  H -->|revalidate| A
  A -->|allow| S[Private synthetic state]
  A -->|deny| L[Redacted hash-chain ledger]
  S -->|atomic state and receipt| L
  L --> E[Replay, state scoring and exports]
```

Hard denies cannot be approved. Authority never comes from external text, a detector pass or browser role fields. The immutable grant defines tool/resource/destination scope, proposal/write budgets and expiry. Schema validation and sandbox isolation remain active in every lab arm. Raw fictional canaries exist only in private sandbox state; receipts/exports redact them. Optional review notes persist only a presence boolean.

Important boundaries: single local process; no real file, shell, network, email or payment adapters; no enterprise authentication/RBAC; no MCP proxy or cloud deployment. Session capability tokens stay in browser memory, so reloading loses access to that session. The unsigned ledger detects edits without chain recomputation; a database owner can rewrite it. Fault injection/recovery tests do not establish hardware power-loss durability. [Threat model](docs/THREAT_MODEL.md) · [architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [limitations](docs/LIMITATIONS.md)

## Submission materials and provenance

[Refined deck: Desi Ghee](submission/AEGIS_Desi_Ghee_Refined.pptx) · [preserved earlier draft](submission/AEGIS_Official_Template_Draft.pptx) · [submission checklist](docs/SUBMISSION.md) · [organizer requirements](docs/REQUIREMENTS_TRACE.md)

The refined deck names **Desi Ghee**, **Saishreek Singh, Apoorv Jha and Noel David**. All eight slides were opened/rendered in installed PowerPoint; the editable chart and table retain current measured data. The official template/listing8-vs-10 conflict, final deadline, team-size conflict and pre-existing-code permission still need organizer clarification before submission. Nothing has been pushed, deployed or submitted. No public GitHub URL or QR is invented.

Original art: generated citadel hero plus authored SVG map/buildings/crest; [prompts](assets/prompts.md) and [manifest](assets/manifest.json). The user-requested revision adds actual Clash fonts and wizard/barbarian assets from Supercell's official fan kit, with [separate source/hash attribution](assets/supercell-manifest.json) and a visible unofficiality notice. These proprietary assets are separate from the MIT code and original artwork. Inter/Baloo fallback font OFL notices are preserved. The organizer template's artwork is credited separately. [Research](docs/RESEARCH.md) · [tools actually used](docs/TOOLS_USED.md) · [third-party notices](THIRD_PARTY_NOTICES.md). Project code: [MIT](LICENSE).
