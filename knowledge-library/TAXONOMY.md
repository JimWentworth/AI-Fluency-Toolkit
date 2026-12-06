# Knowledge library taxonomy

Version 0.1 · December 6, 2026 · Working draft

The library makes educational development knowledge available to people and to AI-assisted projects. The organizing purpose is informed educational judgment. Topics are not proficiency levels; an entry has one primary category and multiple tags and task associations. A category can remain empty while evidence is curated.

| Category | Scope |
|---|---|
| AI fundamentals | Capabilities, limitations, model behavior and uncertainty. |
| AI collaboration | Iterative prompting, feedback, multimodal work and purposeful use. |
| Context and customization | Instructions, reference knowledge, retrieval and AI project design. |
| Cognition and learning | Attention, memory, metacognition, motivation and cognitive offloading. |
| Educational judgment | Decisions about when, how and whether AI serves learning. |
| Curriculum and assessment | Learning outcomes, assignment design and evidence of learning. |
| Faculty development | Flexible engagement, facilitation, consultation and cohort programs. |
| Instructional content development | Accessible learning materials, templates, authoring and packaging. |
| Responsible AI | Equity, authorship, privacy, societal implications and responsible choices. |
| Institutional support and infrastructure | Access, governance, procurement, integration and maintenance. |
| Evaluation and evidence | Evidence quality, program evaluation, reflection and improvement. |

## Record contract
The machine-readable index is [data/knowledge.json](../data/knowledge.json). Each entry has a stable ID, title, category ID, resource kind, status, locator (repo-root-relative path or public HTTPS URL), summary, tags, task IDs, source attribution, review date and rights note. Unknown review dates are null. Never index private access tokens, raw participant records or restricted materials.

Kinds: research (source-grounded research summary), professional-synthesis (working educational design guidance), illustrative-example (not empirical evidence), evaluation-finding (approved and appropriately aggregated findings), implementation-guide, institutional-resource (attributed source). Status: draft, source-linked, reviewed, release-ready, retired. Source-linked means the source was located; it does not mean its contents have been imported, approved or licensed. Public access is not redistribution permission. Reviewed requires qualified human review; release-ready requires permissions and applicable checks.

Maintain one authoritative document per concept, with cross-links instead of copies. Distinguish scholarly evidence, local guidance and illustrations. Keep institutional instructions in the starter kit, not as behavioral commands embedded in reference documents.

## Curation procedure
Identify source and rights holder; confirm exact version and relevance; extract only authorized material; separate claims and source evidence; write a modular, accessible note; link the original; review with an appropriate specialist; register in the catalog; version changes and re-review outdated material. Keep private source inventory outside this public repo when required. Export searchable PDF or structured AI reference bundles only from reviewed, cleared records; retrieval can be incomplete and does not replace instructions.

## Review priorities
Begin with sources that support the asynchronous training package. Add workshop and institute materials next. Keep the taxonomy provisional until actual content coverage and retrieval quality have been examined.
