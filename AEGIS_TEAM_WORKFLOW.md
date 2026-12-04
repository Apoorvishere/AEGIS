# Working with AEGIS

A fresh operational guide for contributors to [Apoorvishere/AEGIS](https://github.com/Apoorvishere/AEGIS). Read the [handbook](AEGIS_DOCUMENTATION.md) for the problem and the [implementation walkthrough](AEGIS_ENGINEERING_GUIDE.md) for source-level details.

## Prepare a local copy

Install Git, Python 3.12 or uv, and Node.js 22.19+ with npm. The launcher can create the Python environment, install pinned requirements and build the frontend. Initial installation needs network access; the scripted lab does not need a hosted inference key.

```powershell
git clone https://github.com/Apoorvishere/AEGIS.git
cd AEGIS
python scripts/dev.py --setup
```

Use the address printed in the terminal. The default is `http://127.0.0.1:62430`, but the launcher selects an available port when necessary. Leave the terminal running while using the application and stop it with Ctrl+C.

For later launches, use `python scripts/dev.py`. To install and build without serving, use `python scripts/dev.py --setup-only`. To rebuild and start, use `python scripts/dev.py --build`.

## Know what setup creates

The [launcher](scripts/dev.py) creates `.venv`, installs `backend/requirements.lock`, runs npm installation/build inside `frontend`, and starts Uvicorn on loopback. Runtime state goes to `runtime/aegis.sqlite3`. Treat the database as local experimental state, not as a source-code artifact to include in a pull request.

The frontend's build script runs TypeScript's project build followed by Vite. Its package also defines `typecheck`, `test` and `test:browser`; browser checks need their own environment and browser dependencies. A successful compilation alone does not demonstrate approval or receipt behavior.

## Demonstrate a scenario as an investigation

Begin by reading the trusted task. Then inspect the source material and the action being proposed. In Battle Lab, use **The quiet courier** to compare the three authored arms. Before explaining the result, locate the intended inbox, any unauthorized delivery and the final objective outcomes.

Ask someone on the team to point to the exact policy decision and corresponding execution event. If the action was denied, there should be no successful effect for that proposal. If it was reviewed, explain what permission was pending and what changed after the decision.

Finish with the stored receipt and chain verification. Demonstrate playback as inspection of existing events. Describe the data as fictional and the scenario as authored. If you use a real local-model run, identify it explicitly and retain its actual outputs rather than presenting a scripted comparison as generated behavior.

## Submit work through a side branch

Start from a clean checkout. Replace the sample branch suffix and file path below with your actual topic and changed file:

```powershell
git switch main
git pull --ff-only origin main
git switch -c feature/your-topic
# Make the change and inspect it.
git status --short
git diff
git add path/to/your-file
git commit -m "Explain the resulting behavior"
git push -u origin feature/your-topic
```

Open a pull request in this repository with `main` as its base. State what was broken or missing, what users/developers will observe after the change, and how you checked it. Request team review before merging. After merge, update your local `main` before starting the next topic.

An independent repository has its own branches and pull requests. Pushing here does not update Yoriichi-GOD/AEGIS. Coordinate with Saishreek and the team if the change also belongs in the original repository.

## Check the part you changed

For backend regression checks after installation:

```powershell
$env:PYTHONPATH='backend'
.\.venv\Scripts\python.exe -m pytest backend/tests -q
```

For frontend compilation:

```powershell
npm.cmd run build --prefix frontend
```

For a documentation change, open the GitHub-rendered Markdown, follow its local links and inspect the images at ordinary reading width. For behavior changes, add the relevant scenario/API/browser checks and record what actually ran. Historical totals in evidence files belong to those earlier runs.

## Diagnose the layer that failed

If setup cannot find npm, check the Node installation and reopen the terminal after PATH changes. If the launcher says the environment or built frontend is missing, run setup before attempting the application again. If the expected page is unavailable, check the printed address and whether the server terminal is still active.

If a run fails, first distinguish a rejected proposal, missing dependency, expired approval and interrupted runtime. The decision rule, execution status and run error describe different layers. Editing policy to remove an expected denial can invalidate the demonstration rather than fix it.

For a busy database, allow the other bounded local operation to finish and inspect which process owns the checkout. Avoid deleting a database as a first troubleshooting step: it contains the evidence you may need to understand the failure.

## Optional inference is a separate setup

The basic launcher does not install the Qwen weights or llama.cpp runtime. Before running setup scripts, inspect [setup_local_operator.py](scripts/setup_local_operator.py) and the pinned metadata in [models/local-operator](models/local-operator/). A model server must match the expected identity before model proposals are available. Keep downloaded binaries out of commits and verify generated behavior through actual proposals and events.

## Keep the review useful

Prefer one focused change per branch. Include changed source, relevant tests and corresponding documentation together. Preserve the license and authorship, avoid committing credentials/runtime databases, and explain any remaining limitation in the pull request. For visuals, include an actual rendered capture so the team can review layout without reproducing your environment.

## Authorship

AEGIS is the Desi Ghee team project of **Saishreek Singh, Apoorv Jha and Noel David**. **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD)) created and maintained the [original repository](https://github.com/Yoriichi-GOD/AEGIS).** This independent repository retains that implementation and its history. This documentation set is newly written for Apoorvishere/AEGIS from implementation inspection; it does not claim authorship of the underlying code. See [ATTRIBUTION.md](ATTRIBUTION.md) and [LICENSE](LICENSE).
