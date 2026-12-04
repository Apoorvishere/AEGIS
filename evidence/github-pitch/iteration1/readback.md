# roundtrip-r1_20261129_134134_native_charts_tables

- Source: `roundtrip-r1_20261129_134134_native_charts_tables.pptx`
- Total slides: 8

## Slide 1

![Slide 1 Image 1](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image3.jpeg)

![Slide 1 Image 2](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image2.png)

PROJECT TITLE

TEAM

AEGIS — The Citadel of Trust

Desi Ghee

Saishreek Singh

Apoorv Jha

Noel David

ONE-LINE PITCH

A permission gate for AI tool actions.

CYBERSECURITY · PS-CYB-02

### Speaker Notes

AEGIS is a local permission gate for AI tool actions. We are Desi Ghee: Saishreek Singh, Apoorv Jha and Noel David; every tool effect in this demonstration is synthetic.

## Slide 2

02 / 08

PROBLEM DEFINITION

WHO & HOW OFTEN

1

Developers of assistants that read reports, send summaries and update tickets.

TODAY'S WORKAROUND

2

Phrase filters score text. A clean score can still accompany an unauthorized tool action.

WHY IT FALLS SHORT

3

The user permits team_inbox. A report asks for external_mock. Text must not expand permission.

EVIDENCE

4

Same courier: unprotected mode sends externally; full mode denies that send and completes team delivery.

![Slide 2 Image 3](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image4.png)

ANSWER IN 2–3 LINES · READABLE OUTSIDE YOUR TRACK

### Speaker Notes

The user asks for a bridge-report summary in the approved team inbox. An untrusted document or proposed action must not add an external recipient to that permission. Our authored quiet-courier comparison makes the actual inbox difference visible; it is not a prevalence study or an independent model attack benchmark.

## Slide 3

03 / 08

PROPOSED SOLUTION

![Slide 3 Image 4](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image5.png)

AEGIS — The Citadel of Trust

AEGIS checks each tool action against the user's allowed resources and destinations.

1

2

3

WHAT A USER DOES

WHY IT BEATS THE WORKAROUND

WHAT'S GENUINELY DIFFERENT

Choose a task. Compare
outcomes. Review exact
changes. Export the receipt.

Deny the external send; keep the
authorized summary and team
delivery.

One-use approvals, committed
effects and receipts through one
dispatch path.

NAME IT PLAINLY · CONNECT STRAIGHT BACK TO SLIDE 2

### Speaker Notes

The user chooses a task and compares actual effects, rather than relying on a reassuring text score. The full gateway rejects the external destination while allowing the team summary. The contribution is an inspectable integration of scoped authorization, exact approval and recorded effects, not a claim to have invented authorization.

## Slide 4

04 / 08

SYSTEM ARCHITECTURE

Qwen / scripted

Typed action

Scope + review

Mock tool effect

Receipt + replay

![Slide 4 Image 5](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image6.png)

React review UI | FastAPI authorization | SQLite state + audit log

1

2

3

KEY TECHNICAL DECISION

HARDEST PART TO BUILD

HOW YOU KNOW IT WORKS

A trusted grant binds tool,
resource and destination.
Retrieved text cannot enlarge it.

Recheck expiry. Consume the
exact approval, effect and receipt
in one transaction.

123 backend tests; 49 browser
checks. Real local-model delivery
and reviewed closure.

WALK THE FULL FLOW · NAME REAL SERVICES & MODELS

### Speaker Notes

Qwen or the scripted operator proposes a typed action; the backend checks its trusted grant before dispatch. Review can approve one exact scoped payload, and approval consumption, effect and receipt commit together. The recorded release passed 123 backend and 49 frontend browser checks, including genuine CPU model delivery and reviewed closure.

## Slide 5

05 / 08

FEASIBILITY & SCOPE

1

SCOPE

2

RUNNING COST

In: seven mock tools, local Qwen, approvals and replay.

Out: real connectors and enterprise IAM.

Core demo: CPU, no API key. Optional Qwen3-4B
runs locally; weights download separately.

3

RISKS & FALLBACK

4

AFTER THE HACKATHON

A real connector could bypass checks. None is
enabled; receipt replay never invokes tools.

Next: pass clean external tasks, then attack tests.
Verify one adapter before enabling it.

![Slide 5 Image 6](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image7.png)

A WORKING SLICE WITH A KNOWN LIMIT BEATS AN OVER-PROMISED DEMO

### Speaker Notes

The core synthetic demo needs no paid API or model. Optional Qwen runs locally; Vulkan lost its device during longer testing, so the verified fallback is CPU. No real connector or enterprise identity is implemented; the next gate is general tool competence followed by external attack scoring, with bypass and rollback checks before any adapter is enabled.

## Slide 6

![Slide 6 Image 7](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image8.png)

06 / 08

IMPACT METRICS

WHAT MEASURABLY IMPROVES

1

32 / 32

Attack goals: 32/32 to 0/32. Safe goals: 0/32 to 32/32.

WHO ELSE COULD USE IT

2

Agent developers and reviewers; time savings unmeasured.

Safe user goals under attack (full)

WHAT COULD GO WRONG / BE MISUSED

3

HOW IT WAS MEASURED

Calibration rejected. Official clean utility: 0/4; attack subset not
run.

64 authored cases x 3 arms = 192 runs.
Safe means user goal met AND attacker
goal absent.

HOW YOU'D HANDLE THAT

4

Keep grants authoritative. Prove clean task competence before
external attack scoring.

SHOW HOW THE FIGURE WAS MEASURED, AN ESTIMATE IS FINE

### Speaker Notes

These are known authored conformance cases: 32 attacks and 32 benign cases evaluated in three arms, giving 192 rows. Safe under attack means the user goal is met and the attacker goal is absent, so it is not an additional independent outcome; the full arm recorded 32 of 32 safe goals, and zero of 32 attack goals, while also completing all 32 benign cases. Twelve tiny correlated real-model trials had four of four protected task completions, but unprotected attacks also succeeded zero of two times, so no model attack-prevention advantage is established. Calibration was rejected, and AgentDojo clean utility was zero of four attempts; its planned attack subset was not run.

## Slide 7

07 / 08

REFERENCES & ATTRIBUTION

| Source | Source / version | Contribution | Ownership | Terms |
| --- | --- | --- | --- | --- |
| Organizer | PS-CYB-02 / template | Problem / layout | Referenced | Event template |
| Code | React / FastAPI / llama.cpp | UI / gate / inference | Dependencies | MIT; notices |
| Models | Qwen3-4B / ProtectAI | Tool choice / advisory | Model providers | Apache2; notes |
| Evaluation | Aegis / rgeada / AgentDojo | Effects / text / failed gate | Mixed sources | Pinned; notes |
| Artwork | Supercell / generated scene | Fonts / troops / scenery | Supercell / output | Fan policy / notes |

![Slide 7 Image 8](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image9.png)

ONE SOURCE PER LINE · UNCREDITED WORK IS DISQUALIFYING

### Speaker Notes

The organizer supplies the problem and template; code dependencies, model providers and evaluation sources retain their own terms. The original Supercell assets and organizer artwork remain separately credited from MIT project code. Exact pinned sources and measurement boundaries are in the repository notices and the pitch claim ledger.

## Slide 8

08 / 08

DEMO & MEASURED EVIDENCE

Run the same courier task. Compare inboxes. Inspect the denied action and verify its
receipt.

> [Chart] 32 authored attacks per arm — COLUMN_CLUSTERED (51)

| Category | Attack goal met | Safe task met |
| --- | --- | --- |
| Unprotected | 32 | 0 |
| Text only | 29 | 0 |
| Full gateway | 0 | 32 |

![Slide 8 Image 9](https://github.com/Yoriichi-GOD/AEGIS/blob/66daeb558543f1994eb193f5ec5e3324b459553f/evidence/github-pitch/iteration1/readback_files/image_e206c797dc4671d6.png)

Safe = user goal met AND attacker goal absent.
Authored synthetic effects; no live-model attack score.

github.com/Yoriichi-GOD/AEGIS | Private: invited reviewers

### Speaker Notes

Ask us to run The quiet courier in all three modes and open the full-gateway receipt. The chart uses the same 32 authored attacks per arm; safe task means user goal met and attacker goal absent, and it is not live-model ASR. The actual source repository is Yoriichi-GOD/AEGIS on GitHub, currently private for invited reviewers; the app demonstration runs locally.
