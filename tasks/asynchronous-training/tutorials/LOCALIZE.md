# Institutional customization: same learning goal, different institutional context

Version 0.1 · December 6, 2026 · Worked tutorial

This exercise uses a fictional Example Community College. It demonstrates the difference between deterministic presentation changes and semantic adaptation. The sample module is newly authored and not an original Illinois cartridge.

## 1. Establish local context

Copy the institutional branding template, profile, accessibility, governance and decision records. Verify actual institution-specific sources. For this exercise the fictional audience is adult learners and instructors in a commuter college, with variable connectivity; the example uses an instructor-provided text activity and no paid tool or live account. No local policy or approval is inferred.

The [fictional branding JSON](fictional-branding.json) maps color_1 to dark teal for header/body text and color_2 to burnt orange for accents. The original preview uses Illinois-inspired navy/orange and system type, not official licensed brand assets. No logo is included.

## 2. Deterministic transformation

[Original preview](../example-project/preview/index.html) → [fictional palette preview](localized-preview.html). The latter changes only the two design color tokens in the original inline stylesheet. Text, outcomes, feedback, source references and DOM markup remain identical. The script validates six-digit hex colors, ensures primary text contrast against white and pale example backgrounds, and checks the accent against white for focus indicators. This is a limited contrast check, not an accessibility audit.

To reproduce locally from a repository checkout, run:
```
node tasks/asynchronous-training/tutorials/rebrand.mjs
```
The utility reads the original preview and branding JSON and writes localized-preview.html. If developing new content, first regenerate the original preview from the module source using the existing example renderer. Use an actual local branding file in place of the fictional one, mapping its tokens intentionally; do not perform blind find/replace throughout instructional prose.

## 3. Semantic adaptation (human-reviewed)

Use AI or manual editing to localize examples and delivery, not automatically replace institutional names everywhere.

Copyable prompt:

"Using our verified local profile, branding, accessibility and technology context, review the example module. Preserve O1–O3 and the evidence-appraisal exercise. Identify which parts are institution-specific, which are portable, and which need approval. Propose a version for adult learners with variable internet access, using instructor-provided materials and no live AI requirement. Preserve the fictional source counts and uncertainty, do not invent local policy or tool availability, and flag proposed changes before rewriting. Return a change table and revised editable source only after review."

Illustrative change:

- Original scenario: an introductory course in which students interpret research findings.
- Localized scenario: an adult-education course in which learners interpret a report about a workplace training program; provide the complete fictional source on a printable page rather than assuming continuous internet access.
- Preserve: claim-evidence comparison, distinction between reported usefulness and learning, denominator and missing-response reasoning, reasoned choice about AI and aligned assessment.
- Review: ensure the workplace context is familiar without changing the source claim; either retain the library study and frame it as practice for interpreting workplace reports, or author a new internally consistent fictional dataset and revalidate every answer. Never silently mix the two.

## 4. Evaluation

Compare the original and adapted versions using the curriculum map, source register and QA record. Inspect typography, contrast, keyboard focus, reflow, captions/transcripts, local policy, attribution, activity access, feedback and assessment alignment. Confirm that changed examples still support the same intellectual work. Record the exact environment and unresolved checks. The generated preview is a palette-only demonstration, not an LMS import or a full semantic localization.
