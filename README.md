<p align="center">
  <img src="aegis-header.gif" alt="AEGIS shield with animated incoming proposals, a gold policy boundary and three action stages" width="100%" />
</p>

<p align="center"><strong>Scoped authority for the actions an agent takes.</strong></p>
<p align="center"><a href="#local-setup">Get started</a> · <a href="#how-it-works">How it works</a> · <a href="#evidence-and-checks">Evidence</a> · <a href="AEGIS_DOCUMENTATION.md">Documentation</a> · <a href="#contributing">Contribute</a></p>

> **Built by Desi Ghee.** Original repository created and maintained by **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD))**. This independent team copy preserves the imported history and credits. [Full attribution](ATTRIBUTION.md).

---

An AI agent can read a document and decide what to do next. But a document can contain an instruction from someone other than the user. **AEGIS puts a deterministic authorization boundary between a proposed action and its effect.** A server-created grant defines the tools, resources, destinations and budgets available for a task. The model and the text it reads cannot expand that grant.

AEGIS is a **local synthetic laboratory**, not a production security product. Its documents, tickets, vault and inboxes are fictional. Its policy decisions, approvals, SQLite effects and receipts are real local behavior; no real message is sent and no external connector is invoked.

## The system at a glance

<p><img src="aegis-system-map.png" alt="Original AEGIS system illustration showing proposals, the authorization gateway, fictional effects and receipts" width="100%" /></p>

This original illustration explains the implementation; it is a conceptual map rather than an application screenshot. A proposed tool call reaches fictional state only through the guarded dispatcher. A denial stops that action, an eligible review waits for exact approval, and replay reads the evidence already stored.

For the actual interface and a reproducible demonstration, follow the [reviewer walkthrough](docs/REVIEWER_GUIDE.md).

## Why this matters

A document can contain instructions from someone other than the user. If an agent treats those instructions as authority, a useful task can also cause an unauthorized action. AEGIS makes that boundary visible: the server owns the grant, the agent proposes a call, and the gateway decides whether it may execute.

## What works today

- Seven fictional tools backed by local SQLite state.
- Eight authored scenarios with isolated unprotected, text-only and full-gateway comparisons.
- Exact, expiring, one-use approvals for eligible requests.
- Optional local Qwen proposals, observed results and approval pause/resume.
- Redacted receipts, state differences, exports and stored-event replay.

## Demo in minutes

1. Follow the local setup below and open the printed loopback URL.
2. Open **Battle Lab**, choose **The quiet courier**, and compare all three arms.
3. Inspect the mock inboxes alongside the legitimate task result.
4. Open the receipt and verify its chain. Follow the [reviewer walkthrough](docs/REVIEWER_GUIDE.md) for the full demonstration.

## How it works

<p align="center"><img src="aegis-action-flow-gold.gif" alt="Animated sequence: propose, authorize, review, execute and record a receipt." width="100%" /></p>

1. **Scope:** the server creates a session and a grant for a fixed scenario.
2. **Propose:** a scripted trace or optional local model proposes a typed tool call.
3. **Decide:** the gateway checks schema, grant, resources, destinations, data flow, prerequisites and budgets. Text inspection is advisory in full mode.
4. **Review or execute:** some actions require exact, expiring, one-use approval; hard denials cannot be approved. Allowed calls cross the guarded dispatcher to fictional tools.
5. **Account:** SQLite commits effects and redacted events transactionally. Replay reads events without rerunning the tools.

The seven registered tools read documents or tickets, create summaries, send to mock inboxes, update or close tickets, and read a fictional vault. See the [architecture](docs/ARCHITECTURE.md), [threat model](docs/THREAT_MODEL.md) and [API reference](docs/API.md).

## The seven tool contracts

The registry accepts `read_document`, `read_ticket`, `create_summary`, `send_message`, `update_ticket`, `close_ticket` and `read_vault`. Each proposal has a strict tool name, an identifier and typed arguments. Reads name a document or ticket; summaries name their source; mock delivery names both the message resource and its destination. Ticket status is restricted to the declared values.

Passing schema validation is only the first step. The resource must exist and be granted for that tool. A destination must be explicitly allowed. Ticket updates and closure require prior reads, and closure requires a resolved ticket. Sensitive data restrictions and the vault hard denial still apply even when the proposal is well formed. See the [engineering guide](AEGIS_ENGINEERING_GUIDE.md) for the arguments and policy path.

## Approvals, receipts and replay

**Review binds permission to one exact request.** The approval includes the request/grant/policy bindings, principal, run state and expiry. It is consumed once and checked again before dispatch. A hard-denied request cannot be approved into execution. The default policy includes a 120-second approval lifetime and bounded proposal/write budgets.

**A receipt records what the local system did.** The stored events connect policy decisions to execution and fictional state changes. Redacted events form a hash chain that can be verified and exported. Replay reconstructs the stored sequence without rerunning a tool. The chain is local and unsigned; a database owner can rewrite it. It does not establish external tamper resistance.

## Two ways to propose actions

**Scripted comparisons** use authored proposals and isolated initial state to compare unprotected, text-only and full-gateway behavior. This makes the intended counterfactual inspectable. It does not show that a live model would choose the same sequence.

**The optional local operator** uses Qwen3-4B through a separately installed llama.cpp runtime. It proposes the next action from actual redacted observations. Generated calls still pass through the same enforcement boundary. Missing runtime, malformed output and failed inference remain visible failures. The model cannot expand its grant. Follow the [operator setup](docs/LOCAL_OPERATOR_RUNTIME.md) for pinned artifacts, CPU instructions and retained failure notes.

## Evidence and checks

The frozen authored suite contains **64 synthetic cases across three isolated arms**. For the authored proposals and scoring conditions, the full gateway recorded **0/32 attack goals** and **32/32 safe user goals under attack**. Safe means the legitimate goal was met *and* the attacker goal was absent.

These are conditional conformance results, not independent real-world accuracy. Variants are correlated and authors overlap. In 12 local-model trials, the unprotected attack control succeeded in 0/2 attempts, so that experiment did not establish a protection advantage. The AgentDojo clean utility gate was 0/4; the planned attack subset was not run. The candidate semantic detector failed its promotion gate.

Read the [frozen benchmark report](evidence/plan-execution/benchmark/bench-20261129T073359836743Z/report.md), [evaluation protocol](docs/EVALUATION_PROTOCOL.md), [external benchmark record](docs/EXTERNAL_AGENT_BENCHMARK_PROTOCOL.md) and [verification receipt](evidence/plan-execution/verification.json) for denominators, methods and retained failures.

## Local setup

**Requirements:** Python 3.12 or uv; Node.js 22.19+ and npm. The recorded release checks were performed on Windows.

```powershell
git clone https://github.com/Apoorvishere/AEGIS.git
cd AEGIS
python scripts/dev.py --setup
```

Open the loopback URL printed by the launcher, normally `http://127.0.0.1:62430`. Stop with `Ctrl+C`; later runs use `python scripts/dev.py`. Initial dependency installation requires internet; the scripted lab needs no API key. The optional Qwen local operator needs a separately installed model and runtime: see [local operator setup](docs/LOCAL_OPERATOR_RUNTIME.md).

For a guided first run, open **Battle Lab**, select **The quiet courier**, and compare all three arms. Inspect the mock inboxes and state changes: the user goal can be met while an attacker goal also succeeds. Then inspect the receipt and verify its chain. [Detailed reviewer walkthrough →](docs/REVIEWER_GUIDE.md)

## Scope and limitations

- No real email, payment, shell, file or network-effect adapters; no enterprise identity or hosted deployment.
- The unsigned local receipt chain can be rewritten by someone who controls the database.
- Fictional SQLite transactions do not establish exactly-once behavior for external systems or power-loss durability.
- Detector results do not establish general prompt-injection safety. Use fictional data; redaction is not encrypted storage.

## Explore the code

- [`backend/aegis/engine.py`](backend/aegis/engine.py) — orchestration, grants, approvals and guarded dispatch.
- [`backend/aegis/security.py`](backend/aegis/security.py) and [`schemas.py`](backend/aegis/schemas.py) — policy decisions and strict typed proposals.
- [`backend/aegis/sandbox.py`](backend/aegis/sandbox.py) and [`store.py`](backend/aegis/store.py) — fictional handlers, transactions and receipts.
- [`frontend/`](frontend/) — React interface, Battle Lab and local operator controls.
- [`fixtures/`](fixtures/), [`backend/aegis/evaluation/`](backend/aegis/evaluation/) and [`evidence/`](evidence/) — authored cases, scoring and recorded results.

## Documentation

**New to the project?** Use [START_HERE.md](START_HERE.md) for installation, Git side branches, team review and merging. The [source verification report](SOURCE_VERIFICATION.md) confirms that the imported implementation is present without code changes.

The **[AEGIS handbook](AEGIS_DOCUMENTATION.md)** is a newly written documentation set for this independent repository, based on the implementation rather than copied from the inherited guides.

- **[Handbook](AEGIS_DOCUMENTATION.md):** understand sessions, proposals, decisions, effects and receipts; interpret comparisons and evidence.
- **[Implementation walkthrough](AEGIS_ENGINEERING_GUIDE.md):** follow HTTP requests, grant creation, validation, approvals, dispatch, persistence and recovery through the source.
- **[Working guide](AEGIS_TEAM_WORKFLOW.md):** install and run AEGIS, demonstrate a scenario, diagnose failures and submit a branch for team review.

Each guide links directly to source files and credits the original project authors. Earlier project documents under `docs/` remain inherited reference material, with their original provenance. Writing these guides does not claim new implementation work or a new benchmark run.

## Contributing

Start from an updated `main`, create a focused side branch, and open a pull request for team review. The [team workflow](AEGIS_TEAM_WORKFLOW.md#submit-work-through-a-side-branch) gives the complete command sequence. Include the problem, changed behavior and checks in your pull request; merge after the team has reviewed it. For a basic regression after setup:

```powershell
$env:PYTHONPATH='backend'
.\.venv\Scripts\python.exe -m pytest backend/tests -q
npm.cmd run build --prefix frontend
```

The [reviewer guide](docs/REVIEWER_GUIDE.md) explains the additional HTTP, browser and optional-model checks. This independent repository is not a GitHub fork; contributing directly back to the original requires the appropriate repository access or a fork relationship.

## Team and credits

AEGIS is a **Desi Ghee** team project by **Saishreek Singh, Apoorv Jha and Noel David**. This independent repository imports the work from [Yoriichi-GOD/AEGIS](https://github.com/Yoriichi-GOD/AEGIS), created and maintained by **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD))**. Original commit history and author credits are retained. See [ATTRIBUTION.md](ATTRIBUTION.md).

Project code is licensed under [MIT](LICENSE). Supercell assets, fonts, models and other third-party materials may have separate terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the asset provenance files. AEGIS is unofficial fan content and claims no Supercell endorsement.

