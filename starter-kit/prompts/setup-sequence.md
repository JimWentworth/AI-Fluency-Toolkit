# Setup prompt sequence
Version 0.1 · human review required. Run one prompt at a time; preserve accepted changes.

## 1. Establish the profile
Inputs: local institution/unit, public mission and support links, audience and constraints.
Prompt: Using only the provided verified sources, complete institutional-profile.md. Separate facts from assumptions and open questions. Provide source/date per factual claim and list missing authority.
Output: profile draft and unresolved questions. Review: check names, scope and provenance.

## 2. Capture branding
Inputs: official brand pages and branding.template.json.
Prompt: Fill the branding template with verified color tokens, fonts and usage constraints. Keep layout flexible; do not guess logos or licensing. Identify contrast checks and missing fields.
Output: valid JSON and review notes. Review: parse JSON, compare against sources and test combinations.

## 3. Define governance and accessibility
Inputs: public technology inventory, approved policy references, accessibility requirements.
Prompt: Populate technology-and-governance.md and accessibility-standards.md with locally verified requirements. Distinguish vendor editions and data permissions. Mark uncertain items as open; do not infer approval.
Output: context files and decision log entries. Review: local authorities confirm applicable rules.

## 4. Define the operating instructions
Inputs: profile, principles, standards and approved decisions.
Prompt: Adapt master-ai-instructions.md for our environment. Put critical operating requirements in the instruction layer, keep reference facts in context, and show changes for review. Explain which instructions may not be supported by the platform.
Output: revised standalone instructions and change summary. Review: human approves the instruction layer.

## 5. Test and iterate
Inputs: installed instructions, reference context and QA.md.
Prompt: Run the QA scenarios using synthetic data. Report what you actually tested, what reference material was used, failures, uncertainties and proposed fixes. Do not claim checks you cannot perform.
Output: QA report. Review: repeat with representative tasks and confirm outputs independently.

## 6. Begin a task
Inputs: approved institutional kit and a task objective.
Prompt: Identify which institutional instructions and context apply. Ask only for missing task-critical inputs. Propose a Learn / Explore / Create / Evaluate plan and Adopt / Adapt / Create options. Produce an editable first draft and explicit quality criteria.
Output: task brief and draft; human review before implementation.
