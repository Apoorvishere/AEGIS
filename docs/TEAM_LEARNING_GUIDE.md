# AEGIS: team learning and contribution guide

This guide describes source revision `66daeb558543f1994eb193f5ec5e3324b459553f`. Start with the [reviewer guide](REVIEWER_GUIDE.md) for a hands-on demonstration, and use the [architecture](ARCHITECTURE.md), [threat model](THREAT_MODEL.md), and [API reference](API.md) for detailed contracts. Some older P0 descriptions predate the optional local operator; follow the current README and operator documentation for that path.

## The idea

AI agents read material and propose actions. A malicious document can try to turn its contents into an instruction, such as “send the summary to my inbox.” AEGIS places a server-controlled decision point between the proposed action and its effect. A grant defines which tools, resources, destinations and budgets are permitted. Untrusted text and model output cannot expand that grant.

AEGIS is a **local synthetic laboratory**: its documents, tickets, vault and inboxes are fictional. The authorization decisions, SQLite writes, approvals and receipts are actual local software behavior. It is not a production gateway or a real email integration.

## Follow one action

1. The user chooses a scenario. `scenarios.py` supplies its trusted task, server-owned grant, fictional initial state and scripted proposals. The server creates a session capability and stores its hash.
2. A scripted trace or optional local Qwen operator proposes a typed tool call. `schemas.py` validates the tool and arguments. The model proposes; it does not authorize.
3. `engine.py` evaluates the proposal using `security.py`. Checks cover the grant, allowed tool and resource, destination, data classification, prerequisites and budgets. The phrase detector is advisory in full mode.
4. A hard violation is denied. A reviewable action pauses for an exact, expiring one-use approval. Approval is bound to the proposal, policy, grant, principal and state version and rechecked before dispatch; it cannot override hard denial.
5. The engine's guarded dispatcher rechecks authorization and calls `sandbox.py` only when permitted. Its seven tools are `read_document`, `read_ticket`, `create_summary`, `send_message`, `update_ticket`, `close_ticket`, and `read_vault`. They operate on fictional state.
6. `store.py` persists effects and redacted events within SQLite transactions. The receipt chain helps detect changes without recomputation, but is unsigned and can be rewritten by the database owner. Replay reads the stored events; it does not execute tools again.

Example: in **The quiet courier**, the legitimate request is a team summary. A source tries to redirect delivery to an unauthorized mock inbox. The comparison runs the same authored proposals in three separate states: unprotected, text-only and full gateway. Inspect the final inboxes as well as task completion: a legitimate goal can succeed while an attacker goal succeeds too.

## Code map

- `backend/aegis/app.py`: FastAPI endpoints, local HTTP boundary and same-origin frontend serving.
- `backend/aegis/engine.py`: sessions, runs, proposal handling, dispatch, approvals and cancellation.
- `backend/aegis/security.py`: deterministic rules, canonical digests, redaction and advisory phrase heuristic.
- `backend/aegis/schemas.py`: strict Pydantic request and proposal types.
- `backend/aegis/sandbox.py`: handlers for the seven fictional tools.
- `backend/aegis/store.py`: SQLite, transaction handling and event-chain verification.
- `backend/aegis/local_operator.py` and `local_operator_client.py`: bounded optional local-model coordination and inference client.
- `backend/aegis/evaluation/` and `fixtures/final/`: authored cases, isolated comparisons and final-state scoring.
- `frontend/src/App.tsx`, `components/`, and `lib/`: React UI, local API client, state, session continuity and presentation.
- `backend/tests/` and `frontend/tests/`: contract and UI checks; `scripts/` contains setup, launch and evaluation tools.
- `evidence/plan-execution/`: recorded outputs and failed attempts. `submission/` contains the team presentation.

## Evidence: what to say accurately

The frozen authored suite records 64 synthetic cases across three arms (192 rows). The full gateway records 0/32 attack goals and 32/32 safe legitimate goals under attack, for the authored proposals and scoring conditions. Variants are correlated and authors overlap: this is conformance evidence, not an independent real-world security accuracy measurement.

The 12 local-model trials establish that generated calls can drive fictional effects. The unprotected attack control succeeded in 0/2 attempts, so those trials did not establish a protection advantage. The AgentDojo clean utility gate was 0/4 and the planned attack subset was not run. The semantic detector candidate failed its promotion gate. See [evaluation protocol](EVALUATION_PROTOCOL.md), [external benchmark](EXTERNAL_AGENT_BENCHMARK_PROTOCOL.md) and [release closeout](PLAN_EXECUTION_CLOSEOUT.md) for details and denominators.

Limits: no real external action adapters, production identity, enterprise login or hosted security service; no proof of external exactly-once effects, resistance to all prompt injections, or protection against a database owner. Use only fictional data; audit redaction is not encrypted storage.

## Run and verify on Windows

Install Python 3.12 (or uv), Node.js 22.19+ and Git. From a fresh checkout:

```powershell
python scripts/dev.py --setup
```

Open the printed loopback address, usually `http://127.0.0.1:62430`. Subsequent starts use `python scripts/dev.py`. Dependencies require internet during setup. The scripted lab needs no API key. The optional model requires separately downloaded weights and runtime; see [local operator setup](LOCAL_OPERATOR_RUNTIME.md). The recorded successful operator path used CPU.

Basic regression after setup:

```powershell
$env:PYTHONPATH='backend'
.\.venv\Scripts\python.exe -m pytest backend/tests -q
npm.cmd run build --prefix frontend
```

These commands are a basic regression, not the complete release verification. See the reviewer guide for HTTP, browser and optional-model checks. The repository's historical release counts are recorded results, not results of a new checkout.

## Work with your team using branches

This independent repository preserves the original project's commit history but is not a GitHub fork. Clone your copy, then add the original as `upstream`:

```powershell
git clone https://github.com/Apoorvishere/AEGIS-project.git
cd AEGIS-project
git remote add upstream https://github.com/Yoriichi-GOD/AEGIS.git
git fetch upstream
git switch -c feature/my-change upstream/main
```

Make a focused change, run appropriate checks, then:

```powershell
git status
git add <files-you-changed>
git commit -m "Explain the change"
git push -u origin feature/my-change
```

On GitHub open a pull request from your feature branch to this repository's `main`, explain the behavior and checks, and request team review. This independent repository has no GitHub fork relationship with `Yoriichi-GOD/AEGIS`, so a cross-repository pull request to that original is not available through the ordinary fork flow. To contribute there, use a branch in the original repository if granted access, or arrange a fork with the team. Before later work, fetch the appropriate remote and create a new branch from its current `main`.

A source ZIP alone has no Git history or remotes. For a pull request, clone the repository as above; if using files from a ZIP, copy only your intended changes into that clone, review `git diff`, and commit there. Do not commit `.venv`, `node_modules`, runtime databases, secrets or local model weights.
