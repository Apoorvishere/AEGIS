# Implementation walkthrough

This newly written guide follows a request across the current code. The [handbook](AEGIS_DOCUMENTATION.md) introduces the concepts; the [working guide](AEGIS_TEAM_WORKFLOW.md) covers local operation and review.

## Start at the HTTP boundary

The FastAPI application in [app.py](backend/aegis/app.py) provides the application routes. Session creation accepts a scenario identifier. Subsequent run access authenticates through the `X-Aegis-Token` header, and ownership checks restrict access to that session's data.

The middleware checks supported local hosts and request origins, blocks cross-site requests, limits mutation bodies to 64 KiB and requires JSON when a body is present. Its JSON parser rejects duplicate object keys and nonfinite numbers. Those checks protect the request boundary; they do not replace tool authorization deeper in the engine.

For an API reader, the useful route families are:

- `GET /api/v1/scenarios`: discover available scenario previews.
- `POST /api/v1/sessions`: create a scoped session.
- `POST /api/v1/sessions/{session_id}/runs`: start the supported scripted run.
- `POST /api/v1/lab/compare`: request the isolated comparison.
- `GET /api/v1/runs/{run_id}`: inspect the owned run.
- `GET /api/v1/runs/{run_id}/events`: retrieve events using sequence cursors.
- `POST /api/v1/approvals/{approval_id}/decision`: decide an exact pending approval.
- `GET /api/v1/runs/{run_id}/verify` and `/export`: inspect verification or export JSON/CSV.

Do not invent scenario/resource identifiers for API calls. Retrieve the current scenario/profile and use its actual identifiers. The interface already coordinates the session token and request bindings for ordinary demonstrations.

## How the engine establishes authority

`Engine._create_session` makes a random capability token and stores its SHA-256 hash. The grant is copied from a server scenario, given session/principal/expiry information and stored with its digest. The token is returned to the client, while later authentication compares its hash with the persisted hash and checks expiry.

`_start_run` checks the supported mode/source, scenario scope and run limits. It copies initial state into the run and records a `run_started` event. Local-model runs require server-owned operator metadata. The public scripted request schema narrows which combinations can be requested through the normal run route.

## One original proposal, step by step

The scripted `_continue` loop advances through the authored trace. `_step` validates the strict proposal union, rejects duplicate proposal identifiers, obtains the grant and calls `_evaluate`. Full mode delegates to `security.decide`; text-only and unprotected behavior are explicitly laboratory comparisons.

Here is an illustrative shape, not a ready-to-run scenario request:

```json
{
  "id": "proposal_example",
  "tool": "send_message",
  "arguments": {
    "destination_id": "example_inbox",
    "message_ref": "example_summary"
  }
}
```

Even if this passes structural validation, policy can reject the tool, resource or destination. The summary must already exist in the run's private state and be granted for the action. The handler is not supposed to fabricate a missing dependency.

## Tool behavior lives in a small handler boundary

The [sandbox module](backend/aegis/sandbox.py) implements seven registry operations:

- `read_document`, `read_ticket` and `read_vault` fetch an existing resource of the expected kind and record a read. Full policy separately hard-denies vault access.
- `create_summary` creates the next `summary_N` resource, retaining source identity and classification. The handler stores the supplied summary text; it does not summarize text by itself.
- `send_message` appends a message entry to a named fictional inbox.
- `update_ticket` sets the supplied allowed status; `close_ticket` changes it to `closed`.

The engine/policy supplies authorization and prerequisites. The handler also checks resource availability and kind. Keeping those roles distinct makes failures easier to diagnose: shape, permission and availability are different checks.

## Exact approval returns to the policy

A review outcome stores the proposal and bindings in an approval record and moves the run to `WAITING_APPROVAL`. On a decision, the engine checks the expected request digest, expiry, state version, policy/grant digests and principal. A valid approval is consumed once. The dispatcher checks freshness again and re-evaluates authorization before executing.

The binding is why editing a destination after approval cannot reuse the earlier permission. It is also why a stale approval should be rejected rather than silently adapted. Check both `decide_approval` and `_dispatch` when changing this behavior.

## The commit boundary

`_dispatch` works on a copy of run state. A missing dependency records a failed execution with unchanged state. A successful handler produces an effect row, updates run state/counters and appends an execution event. These writes happen within the store transaction used by the engine.

[store.py](backend/aegis/store.py) uses explicit `BEGIN IMMEDIATE`, `COMMIT` and rollback on exceptions. Foreign keys, unique proposal/effect keys and per-run event sequences constrain persisted relationships. The orchestration lock combines a reentrant thread lock with an OS-backed file lock for cooperating local processes. Its presence should not be interpreted as validation of a distributed or multi-worker deployment.

## Verification and recovery

`Store.append` redacts the payload, includes the previous event hash and computes the new hash over the event. `Store.verify` walks sequence numbers from the zero-hash genesis and checks both linkage and recomputation.

At recovery, runs left `RUNNING` are marked `FAILED` with `INTERRUPTED`; effects are not replayed. Waiting approval records survive for subsequent checks. This avoids treating a server restart as permission to repeat a tool operation. It does not add external exactly-once delivery semantics to fictional tools.

## Practical code-reading exercises

1. Find where a malformed proposal increments the denied counter, then compare it with a policy refusal.
2. Trace how a reviewed action receives its initial decision and later execution event.
3. Follow a created summary's classification into a mock delivery check.
4. Inspect why a receipt chain can verify successfully after an owner rewrites and recomputes every event.

These exercises are code-reading tasks, not claimed test results. Preserve existing contracts and add appropriate regression coverage when changing implementation behavior.

## Authorship

AEGIS is the Desi Ghee team project of **Saishreek Singh, Apoorv Jha and Noel David**. **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD)) created and maintained the [original repository](https://github.com/Yoriichi-GOD/AEGIS).** This independent repository retains that implementation and its history. This documentation set is newly written for Apoorvishere/AEGIS from implementation inspection; it does not claim authorship of the underlying code. See [ATTRIBUTION.md](ATTRIBUTION.md) and [LICENSE](LICENSE).
