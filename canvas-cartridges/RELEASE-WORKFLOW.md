# Four-module cartridge release workflow

Working intake and QA procedure · December 6, 2026

## Intake status
Search of available Library and Drive records for IMSCC exports did not locate authoritative binaries for the four modules. A historical course-content extract, *understanding-generative-ai-course-content.pdf*, saved August 31, 2026, identifies a May 15, 2026 Canvas export as its source and describes 13 pages. It explicitly excludes the module quiz and embedded Quick Checks. It is a useful review source, not a complete export, not the current authoritative module and not permission to redistribute. Do not publish the PDF or rebuild the missing assessment from guesses.

| Module | Authoritative export | Permission | Sandbox import |
|---|---|---|---|
| Understanding Generative AI | Pending; historical text extract located | Pending | Not tested |
| Using Generative AI as a Collaborator | Pending | Pending | Not tested |
| Designing AI Interaction for Consistency | Pending | Pending | Not tested |
| Engaging with Multimodal AI | Pending | Pending | Not tested |

## Obtain and review
Request a current .imscc from the authorized course owner for each module, ideally exported from a clean distribution sandbox containing only that module and dependencies. Record source course/version, export date, content owner and reviewer. Canvas Settings → Export Course Content can create a course export; use a clean module-only course when producing an individual package. See https://community.instructure.com/en/instructure/kb/articles/660734-how-do-i-export-a-canvas-course and https://community.instructure.com/en/instructure/kb/articles/660732-how-do-i-import-content-from-common-cartridge-into-canvas. Do not assume exporting includes every quiz, linked resource or integration.

Inspect privately first. Verify archive integrity, manifest, referenced paths, page/module order, file types, assessment items and feedback, links, media permissions, tool dependencies (including DesignPLUS, embedded interactive objects and LTI), local policies, confidential or personal data, accessibility, attribution and rights. Preserve original export separately; version cleaned distribution copy. Do not execute embedded code during inspection. Never publish unreviewed source files to this public repository.

## Acceptance and packaging
Import into a fresh Canvas sandbox, review warnings, compare the source inventory with actual imported resources, test student view, navigation, files/media, links, grading/feedback, completion and accessible alternatives. Test with local reviewers. For other LMSs follow the [migration guide](../tasks/asynchronous-training/ADOPT-ADAPT.md); native import and manual recreation are different workflows. Record exact version and losses.

Release one approved .imscc per module, with module title, date/version, checksum, contents and exclusions, permissions, dependencies, test record, migration notes and editable source where cleared. Combined four-module package is optional and requires separate test. No binary released until checks and approvals are documented.

## Suggested first action
Obtain Understanding Generative AI's current export and use it to establish the repeatable acceptance record before processing the other three modules. The historical extract can assist comparison but is not a substitute for original export and actual import.
