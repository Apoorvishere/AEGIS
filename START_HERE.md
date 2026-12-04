# Start here: install AEGIS and work through Git

This file travels with the development ZIP. **Extract the entire archive first**, then open a terminal in the extracted `AEGIS` folder containing this file, `backend`, `frontend` and the hidden `.git` directory. Keep the files together. The archive includes the repository history and points `origin` to `https://github.com/Apoorvishere/AEGIS.git`.

## 1. Check the tools

Install Git, Python 3.12 (or uv) and Node.js 22.19+ with npm. This package was prepared on Windows; use the commands below in PowerShell. Reopen your terminal after installing tools.

```powershell
git --version
python --version
node --version
npm.cmd --version
git status
git remote -v
```

`git status` should identify a repository and show a clean working tree. `origin` should point to your Apoorvishere/AEGIS repository. If `.git` was omitted by an extractor, clone a normal checkout instead of running `git init` over the extracted source:

```powershell
git clone https://github.com/Apoorvishere/AEGIS.git AEGIS-working
cd AEGIS-working
```

Do not initialize a new unrelated Git history or force-push the archive over the remote. GitHub's ordinary Download ZIP does not contain `.git`; this development package does.

## 2. Install and launch

```powershell
python scripts/dev.py --setup
```

The launcher creates `.venv`, installs the pinned Python requirements, installs the locked frontend dependencies, builds the frontend and starts the local application. Installation requires internet access. Use the exact loopback address printed by the launcher; the default port is 62430 and may change if occupied. Ctrl+C stops the process. For later runs:

```powershell
python scripts/dev.py
```

The scripted laboratory uses no API key. Optional Qwen weights and llama.cpp binaries are not in the ZIP. Follow the pinned local-operator setup only if you need real generated proposals. Generated environments, databases and dependency folders are recreated locally.

## 3. Configure your commit identity and sign in

If Git has no identity configured, set your actual name and your preferred GitHub-verified or GitHub-provided private commit email. Replace the example values:

```powershell
git config user.name "Your Name"
git config user.email "your-verified-or-noreply-email"
```

These commands set identity for this checkout. They do not sign in. HTTPS push may open Git Credential Manager's GitHub sign-in. Use your own authorized account; this archive contains no saved credential or token. Passwords are not placed in remote URLs.

## 4. Start a side branch

Begin with a clean working tree. Replace `feature/your-topic` with a descriptive name:

```powershell
git switch main
git pull --ff-only origin main
git switch -c feature/your-topic
```

Edit the intended files. Review and stage only those files; replace the path below:

```powershell
git status --short
git diff
git add path/to/changed-file
git diff --cached
git commit -m "Describe the concrete change"
git push -u origin feature/your-topic
```

Do not commit `.env` values, access tokens, runtime databases, model weights, `.venv`, `node_modules` or build/test output. The repository's ignore rules help, but inspecting the staged diff remains necessary.

## 5. Check your change

After setup, backend checks are:

```powershell
$env:PYTHONPATH='backend'
.\.venv\Scripts\python.exe -m pytest backend/tests -q
```

For frontend compilation:

```powershell
npm.cmd run build --prefix frontend
```

Run the relevant application/API/browser checks for behavioral changes. A frontend build alone does not exercise approvals or model behavior. In your pull request, list what actually ran and any prerequisite you could not satisfy.

## 6. Discuss and merge with the team

Open your repository on GitHub. Create a pull request with **base: main** and **compare: feature/your-topic**. Explain the problem, changed behavior, test results and any remaining limitation. Share the pull-request link with the team, answer review comments and push follow-up commits to the same branch.

Merge through GitHub's merge button after the team approves and the required checks pass. You do not need a separate direct push to `main` after that merge. Update your local main:

```powershell
git switch main
git pull --ff-only origin main
```

For an explicitly agreed local merge instead of a GitHub merge, first update main, merge the reviewed branch and push. Do not perform both merge routes for the same change unnecessarily:

```powershell
git switch main
git pull --ff-only origin main
git merge --no-ff feature/your-topic
# Run the agreed checks on the merged result.
git push origin main
```

Use this route only when team rules permit direct main updates. If Git reports a conflict, inspect `git status`, resolve the marked files deliberately, stage the resolutions and complete the merge. `git merge --abort` returns from an unfinished merge. Never use a force push to bypass discussion or a rejected update.

## 7. Common situations

- **Uncommitted changes block switching:** commit the intended work on its branch or use a named stash deliberately; inspect it before dropping anything.
- **Push is rejected because the remote advanced:** fetch and inspect the new commits, integrate them with the team's preferred merge/rebase process, resolve conflicts and rerun relevant checks. Do not blindly force-push.
- **Permission denied:** check `git remote -v` and which GitHub account signed in. Repository access must be granted to that account.
- **The app does not open:** confirm that the server terminal is running and use its printed port.
- **A policy denial appears:** inspect the rule and scenario before changing code; it can be the expected outcome.

## Continue learning

[Documentation hub](AEGIS_DOCUMENTATION.md) · [Implementation walkthrough](AEGIS_ENGINEERING_GUIDE.md) · [Source verification](SOURCE_VERIFICATION.md).

Credit: the original AEGIS repository was created and maintained by Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD)), with Desi Ghee teammates Apoorv Jha and Noel David. Imported source history and licenses are retained.

