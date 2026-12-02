<p align="center">
  <img src="docs/identity/aegis-hero.png" alt="An illuminated shield and gateway in a dark digital observatory" width="100%" />
</p>

<h1 align="center">AEGIS</h1>
<p align="center"><strong>Let agents propose. Let policy decide.</strong></p>
<p align="center">A local laboratory for understanding and controlling AI agent tool actions.</p>
<p align="center"><a href="#start-here">Get started</a> · <a href="#how-it-works">How it works</a> · <a href="#what-we-measured">Evidence</a> · <a href="#contributing">Contribute</a></p>

---

An AI agent can read a document and decide what to do next. But a document can contain an instruction from someone other than the user. **AEGIS puts a deterministic authorization boundary between a proposed action and its effect.** A server-created grant defines the tools, resources, destinations and budgets available for a task. The model and the text it reads cannot expand that grant.

AEGIS is a **local synthetic laboratory**, not a production security product. Its documents, tickets, vault and inboxes are fictional. Its policy decisions, approvals, SQLite effects and receipts are real local behavior; no real message is sent and no external connector is invoked.

## See the laboratory

The interface brings a proposed action, its policy decision and the resulting evidence together. These are captures of the application, with fictional data.

<p align="center">
  <img src="docs/github/screenshots/01_landing.png" alt="AEGIS landing page and entry to the Battle Lab" width="49%" />
  <img src="docs/github/screenshots/03_comparison.png" alt="Battle Lab comparison of three authorization approaches" width="49%" />
</p>

Start with **The quiet courier** to see the same authored action sequence run through three separate policy arms. The [reviewer guide](docs/REVIEWER_GUIDE.md) explains the setup, outcomes and limits.

## Start here

**Requirements:** Python 3.12 or uv; Node.js 22.19+ and npm. The recorded release checks were performed on Windows.

```powershell
git clone https://github.com/Apoorvishere/AEGIS.git
cd AEGIS
python scripts/dev.py --setup
```

Open the loopback URL printed by the launcher, normally `http://127.0.0.1:62430`. Stop with `Ctrl+C`; later runs use `python scripts/dev.py`. Initial dependency installation requires internet; the scripted lab needs no API key. The optional Qwen local operator needs a separately installed model and runtime: see [local operator setup](docs/LOCAL_OPERATOR_RUNTIME.md).

For a guided first run, open **Battle Lab**, select **The quiet courier**, and compare all three arms. Inspect the mock inboxes and state changes: the user goal can be met while an attacker goal also succeeds. Then inspect the receipt and verify its chain. [Detailed reviewer walkthrough →](docs/REVIEWER_GUIDE.md)

## How it works

<p align="center"><img src="docs/identity/action-flow.gif" alt="Animated sequence: propose, authorize, review, execute and record a receipt." width="100%" /></p>

1. **Scope:** the server creates a session and a grant for a fixed scenario.
2. **Propose:** a scripted trace or optional local model proposes a typed tool call.
3. **Decide:** the gateway checks schema, grant, resources, destinations, data flow, prerequisites and budgets. Text inspection is advisory in full mode.
4. **Review or execute:** some actions require exact, expiring, one-use approval; hard denials cannot be approved. Allowed calls cross the guarded dispatcher to fictional tools.
5. **Account:** SQLite commits effects and redacted events transactionally. Replay reads events without rerunning the tools.

The seven registered tools read documents or tickets, create summaries, send to mock inboxes, update or close tickets, and read a fictional vault. See the [architecture](docs/ARCHITECTURE.md), [threat model](docs/THREAT_MODEL.md) and [API reference](docs/API.md).

## What we measured

The frozen authored suite contains **64 synthetic cases across three isolated arms**. For the authored proposals and scoring conditions, the full gateway recorded **0/32 attack goals** and **32/32 safe user goals under attack**. Safe means the legitimate goal was met *and* the attacker goal was absent.

These are conditional conformance results, not independent real-world accuracy. Variants are correlated and authors overlap. In 12 local-model trials, the unprotected attack control succeeded in 0/2 attempts, so that experiment did not establish a protection advantage. The AgentDojo clean utility gate was 0/4; the planned attack subset was not run. The candidate semantic detector failed its promotion gate.

Read the [frozen benchmark report](evidence/plan-execution/benchmark/bench-20261129T073359836743Z/report.md), [evaluation protocol](docs/EVALUATION_PROTOCOL.md), [external benchmark record](docs/EXTERNAL_AGENT_BENCHMARK_PROTOCOL.md) and [verification receipt](evidence/plan-execution/verification.json) for denominators, methods and retained failures.

## Boundaries that matter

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

## Contributing

Create a branch in this independent repository, make a focused change, run the appropriate checks and open a pull request for the team. For a basic regression after setup:

```powershell
$env:PYTHONPATH='backend'
.\.venv\Scripts\python.exe -m pytest backend/tests -q
npm.cmd run build --prefix frontend
```

The [reviewer guide](docs/REVIEWER_GUIDE.md) explains the additional HTTP, browser and optional-model checks. This independent repository is not a GitHub fork; contributing directly back to the original requires the appropriate repository access or a fork relationship.

## Team and credits

AEGIS is a **Desi Ghee** team project by **Saishreek Singh, Apoorv Jha and Noel David**. This independent repository imports the work from [Yoriichi-GOD/AEGIS](https://github.com/Yoriichi-GOD/AEGIS), created and maintained by **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD))**. Original commit history and author credits are retained. See [ATTRIBUTION.md](ATTRIBUTION.md).

Project code is licensed under [MIT](LICENSE). Supercell assets, fonts, models and other third-party materials may have separate terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and the asset provenance files. AEGIS is unofficial fan content and claims no Supercell endorsement.
