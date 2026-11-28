# Submission pack and unresolved requirements

Prepared locally for PS-CYB-02. Nothing has been submitted or published.

- `submission/AEGIS_Official_Template_Draft.pptx`: editable eight-slide draft preserving the downloaded official template, native references table and native benchmark chart; actual UI screenshot. Team identity fields remain clearly pending unless supplied by the user.
- `docs/PITCH_CONTENT.md`: the actual deck content and evidence source.
- `evidence/benchmark/`: immutable results, case/proposal CSVs, source/fixture manifests, honest figures and negative text-only examples.
- `evidence/browser/`: actual app screenshots, automated flow results and Axe output.
- `evidence/verification.json`, `evidence/clean-start.json`, `evidence/performance/`: software, clean setup and local performance evidence.
- `docs/DEMO_SCRIPT.md`: 90-second script and fallback disclosure.

## Verified public instructions

The organizer submission page asks for its official template and accepts PPT/PPTX/PDF up to 20 MB. Its template is eight slides. The Devfolio listing asks for ten slides. Public team-size descriptions differ (3–5 vs 4–5). Detailed source/access/browser evidence is saved in `evidence/organizer/` and summarized in RESEARCH.md.

## Before external submission

Resolve the slide-count/team-size conflicts, deadline/timezone, PS selection status, eligibility and reuse of pre-event code with organizer. Add the real team name, names and required contact details. Review final materials and choose repository visibility/destination. A real GitHub URL can be added after authorized creation/publication; do not substitute a fabricated link. The user handles submission unless explicitly delegating that action. A successful upload requires an observed receipt.

The deck is an evidence-supported draft, not a claim of accepted participation or confirmed contest compliance. Preserve the unchanged official source PPTX separately from filled deliverables. No private prior-project material is included.

## Rebuild the local deck

`scripts/build_pitch.mjs` uses the Codex bundled Artifact Tool/runtime described in TOOLS_USED.md. It reads the latest actual benchmark and saved screenshot, fills the source template, embeds native chart data and validates a new output. Use a new filename because the finalizer preserves existing deliverables:

```powershell
& 'C:\Users\nrgen\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' scripts\build_pitch.mjs AEGIS_Official_Template_Draft_v2.pptx
```

Runtime locations can be supplied through `AEGIS_RUNTIME_NODE_MODULES`, `AEGIS_RUNTIME_PYTHON` and `AEGIS_PRESENTATION_SKILL`. Team details can be supplied privately in ignored `runtime/team.json` as `{ "name": "...", "members": ["..."] }`. Do not put personal contact data in public source accidentally. The checked deliverable uses the supplied template's Calibri/Arial Black and eight-slide count. It was rendered and inspected with Artifact Tool; native PowerPoint/Google Slides opening was not performed.
