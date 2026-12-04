> **Historical comparison report:** the report below describes the full pre-compaction repository. The compact snapshot intentionally archives the material listed in [ARCHIVED_MATERIAL.md](ARCHIVED_MATERIAL.md) and starts a new history. Application source remains unchanged.

# Source-import verification

Checked on 3 December 2026 against the actual Git objects fetched from both public repositories.

- Original: [Yoriichi-GOD/AEGIS](https://github.com/Yoriichi-GOD/AEGIS), `main` at `66daeb558543f1994eb193f5ec5e3324b459553f`.
- Independent copy before this documentation update: [Apoorvishere/AEGIS](https://github.com/Apoorvishere/AEGIS), `main` at `fbbb4838070e428eab86d59160bd8d16300fd097`.
- The original commit is an ancestor of the independent copy: **verified**.
- Original tracked paths: **1126**.
- Original paths deleted from the independent copy: **0**.
- Original paths changed: **README.md only**, for the independent copy's presentation and links.
- The other **1125 original paths** retain identical Git content and modes, including application code, tests, fixtures, evidence, models metadata, documentation, assets and presentation files.

The independent copy adds attribution, companion documentation and custom README graphics. No application code was re-imported or modified for this delivery. Custom gold/charcoal README graphics already exist and were preserved.

## What was reviewed

The review covered the original README and evidence claims; strict tool schemas and deterministic policy; session/run orchestration, approvals and guarded dispatch; fictional handlers; SQLite transactions, locking and receipt verification; the local-model coordinator; launcher and package scripts; the documentation index, reviewer/architecture/operator guides; and banner/screenshot provenance. Original README assets include `docs/github/brand-banner.svg` and byte-preserved application captures listed in `docs/github/manifest.json`. Product imagery includes separately licensed Supercell assets; see `THIRD_PARTY_NOTICES.md`.

## Reproduce the comparison

From a normal Git checkout with network access:

```powershell
git fetch https://github.com/Yoriichi-GOD/AEGIS.git main
git merge-base --is-ancestor FETCH_HEAD HEAD
git diff --name-status FETCH_HEAD HEAD
git diff FETCH_HEAD HEAD -- backend frontend scripts fixtures models assets tests .github
```

The ancestry command returns exit code 0 for an included original history. The final diff was empty at this review. New documentation and README-only differences are expected in the broader diff. Recheck after either repository changes; this report describes the pinned revisions above, not future commits.

Verification of imported source is separate from software execution checks. Current delivery check results and ZIP integrity are recorded in the package's `PACKAGE_VERIFICATION.json` when the archive is built. Historical benchmark results remain historical.
