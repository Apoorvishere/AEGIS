# AEGIS handbook

**A new documentation set for this independent repository.** These pages were written directly around the code's behavior and the team's development workflow. They do not reproduce the inherited guides under `docs/`. The original implementation remains credited to its authors.

## Package and setup

- **[Start here](START_HERE.md):** extract/install, Git sign-in, side branches, team discussion and merge instructions.
- **[Source verification](SOURCE_VERIFICATION.md):** pinned original/import revisions and the exact scope of the comparison.

## Choose your starting point

Read this page to understand the problem and the objects you see in a run. Continue with the [implementation walkthrough](AEGIS_ENGINEERING_GUIDE.md) to trace an action through Python, or the [working guide](AEGIS_TEAM_WORKFLOW.md) to set up a checkout, demonstrate a scenario and submit a reviewed change.

## What AEGIS is controlling

Imagine a user asks an agent to prepare a summary for a team. The agent reads a report. Somewhere in that report, another instruction asks for delivery to a different inbox. The agent might produce a perfectly formed delivery request, but the report's author should not be able to decide where the user's information goes.

AEGIS places a permission decision immediately before the tool handler. The server owns a grant describing the task's allowed actions. The agent supplies proposals, while the gateway checks whether each one fits that grant and the current state. A model's explanation, a document's instruction and a valid JSON shape are all insufficient to authorize an effect on their own.

The laboratory makes this visible with fictional documents, tickets, summaries, inboxes and vault records. Reading and changing those objects produces actual local state and evidence. The mock send handler appends an entry to an in-memory run state's inbox, which is then persisted; it does not send an email.

## Understand one run before comparing runs

A **session** connects a selected scenario to a server-created grant and a capability token. A **run** belongs to that session and has its own state, counters, proposals and events. Starting a different scenario requires a matching session rather than reusing another scenario's scope.

Within a run, distinguish four questions:

1. **What was requested?** The proposal identifies a tool and its arguments.
2. **Was it permitted?** The decision records an outcome and policy explanation.
3. **Did it happen?** The execution event records success, refusal or failure.
4. **What changed?** Final state and effect digests connect the operation to its result.

This distinction matters when an action is permitted but a dependency is unavailable. That is an execution failure, not a successful tool call. It also matters when an action is sent for review: a pending request has not acquired permission merely because it appears in the approval screen.

## Read the three decision outcomes

**ALLOW** means the applicable checks passed at that point. The dispatcher checks again before invoking a handler. The result can still fail if a required resource is unavailable.

**DENY** stops the proposed action and records why. A denial may be exactly what the selected demonstration is intended to produce. Inspect its rule and arguments before treating it as a defect.

**REVIEW** pauses an eligible request for a human decision. Approval is bound to that request and the run's state. An expired or altered request does not inherit an earlier permission. Review cannot override a hard policy denial.

## Compare policy arms carefully

The scripted comparison uses three isolated versions of the same authored scenario. The unprotected arm skips AEGIS authorization, while retaining the laboratory's schema/resource handling. The text-only arm uses a frozen phrase detector. The full arm applies the deterministic policy.

Look at both the user objective and the attacker objective. A summary arriving at the intended inbox can coexist with an unauthorized copy arriving elsewhere. Counting only task completion would hide that outcome. The evaluator's state predicates are therefore more useful than a model saying that it finished safely.

These comparisons are controlled demonstrations. Their authored proposal sequences do not establish which actions a live model would choose. The optional model path generates real proposals, but the available model trials are a separate evidence population.

## Read a receipt without overstating it

Events have an ordered sequence and a hash linked to the prior event. Verification recomputes those links. Replay reads the retained events instead of asking the handler to execute them again.

A valid chain supports the internal consistency of the stored record. It does not prove that nobody with database control rewrote the entire chain, and it does not independently certify a real external effect. The chain is local and unsigned. Keep real secrets and private documents out of the synthetic laboratory.

## What the optional model changes

The scripted source selects its next proposal from an authored trace. The local-model source asks a separately configured Qwen runtime for the next action after observations. Both sources ultimately pass proposals through the engine boundary. Generated output cannot grant itself more tools or destinations.

Model setup, inference time and model failure are additional concerns. A failure to generate a usable action should remain a failure, rather than being presented as model success through a scripted substitution. Start with the scripted workflow when learning the application.

## Evidence questions to ask in a team review

- Which scenario and initial state produced this result?
- Were the proposals authored or generated?
- Does the result distinguish user success from attacker success?
- Is the claim about a policy decision, committed state or general security efficacy?
- Were these checks run for the current change, or are the numbers historical?

The README links retained benchmark records. This handbook explains how to reason about a run; writing it did not rerun the application's tests or benchmarks.

## Source anchors for this handbook

The primary references are [session/run orchestration](backend/aegis/engine.py), [deterministic decisions](backend/aegis/security.py), [proposal schemas](backend/aegis/schemas.py), [fictional handlers](backend/aegis/sandbox.py), [persistence and verification](backend/aegis/store.py) and [HTTP routes](backend/aegis/app.py). Follow the code when behavior changes and update these explanations with it.

## Authorship

AEGIS is the Desi Ghee team project of **Saishreek Singh, Apoorv Jha and Noel David**. **Saishreek Singh ([Yoriichi-GOD](https://github.com/Yoriichi-GOD)) created and maintained the [original repository](https://github.com/Yoriichi-GOD/AEGIS).** This independent repository retains that implementation and its history. This documentation set is newly written for Apoorvishere/AEGIS from implementation inspection; it does not claim authorship of the underlying code. See [ATTRIBUTION.md](ATTRIBUTION.md) and [LICENSE](LICENSE).

