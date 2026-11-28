# AEGIS — The Citadel of Trust

Let agents think freely; make every consequential action earn permission.

**Working local P0:** seven synthetic tools, eight authored raids, default-deny dispatch, one-time exact approvals, isolated three-arm comparisons, redacted receipts, state diffs and a frozen evaluation. React/TypeScript UI and FastAPI/SQLite backend run on one loopback origin. All effects are fictional. Proposals are explicitly scripted; live model inference is deferred.

![Actual Aegis Citadel application](evidence/browser/final-citadel.png)

## Run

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

## Reproduce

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

[Official-template eight-slide draft](submission/AEGIS_Official_Template_Draft.pptx) · [pitch content](docs/PITCH_CONTENT.md) · [submission checklist](docs/SUBMISSION.md) · [organizer requirements](docs/REQUIREMENTS_TRACE.md)

The official template has 8 slides while the Devfolio listing asks for 10. Team details, final deadline, team-size conflict and pre-existing-code permission need organizer/user confirmation before submission. Source is a local Git repository; nothing has been pushed, deployed or submitted. No public GitHub URL or QR is invented.

Original art: generated citadel hero plus authored SVG map/buildings/crest; [prompts](assets/prompts.md) and [manifest](assets/manifest.json). Fonts are locally bundled with preserved OFL notices. The organizer template's artwork is credited separately and is not used in the application. [Research](docs/RESEARCH.md) · [tools actually used](docs/TOOLS_USED.md) · [third-party notices](THIRD_PARTY_NOTICES.md). Project code: [MIT](LICENSE).
