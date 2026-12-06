# Adopt or adapt the Illinois modules

Working guide · December 6, 2026. No cartridges are available for download yet.

## Adopt: four initial Canvas modules

The proposed first distribution set uses the current public module titles:

| Module | Scope | Status |
|---|---|---|
| Understanding Generative AI | Model behavior, capabilities and limitations | Awaiting source export, review and import test |
| Using Generative AI as a Collaborator | Prompt patterns, iterative exploration and human judgment | Awaiting source export, review and import test |
| Designing AI Interaction for Consistency | More reliable interactions, context and customization | Awaiting source export, review and import test |
| Engaging with Multimodal AI | Working with images, audio, video and other modalities | Awaiting source export, review and import test |

The module selection is for toolkit distribution; the current certificate permits flexible combinations. Source: https://citl.illinois.edu/generative-ai-fluency-modules and https://citl.illinois.edu/ai-fluency-certificate.

### Preparation by the publishing team
1. Confirm the authoritative Canvas course/module version and owner. Export from a clean development or distribution course, not a live course with sensitive content.
2. Review every page, attachment, activity, quiz, media embed, link, attribution and tool dependency. Remove institutional-only information or replace it with adaptable guidance. Establish distribution permission for each item, including DesignPLUS-related assets and third-party media.
3. Prepare one IMSCC export per module (e.g. copy only the module and necessary dependencies into a clean sandbox course, verify, then export). Also consider a combined four-module package after individual validation.
4. Import each export into a fresh Canvas sandbox. Compare expected content against actual imported content, check student view, module order, links, quizzes and accessible alternatives. Fix the source and repeat.
5. Publish versioned files, manifests, rights notes, known limitations, change logs and source formats only after approval. Do not publish the original unreviewed export.

### Import at a receiving institution
Obtain a cleared release and read its manifest. Create a sandbox course. In Canvas Settings, use Import Course Content and select the appropriate Common Cartridge or Canvas export type for the package. Upload the file, select content as appropriate, inspect import warnings, and test as a learner before copying to a live course. Avoid repeated imports into production: duplicate content and identifier collisions can occur. Reconfigure local integrations; external LTI tool settings are not reliably transferred.

Official Canvas guidance:
- https://community.instructure.com/en/instructure/kb/articles/660734-how-do-i-export-a-canvas-course
- https://community.instructure.com/en/instructure/kb/articles/660732-how-do-i-import-content-from-common-cartridge-into-canvas

## Adapt: localize or migrate to a different LMS

Treat curriculum, presentation, and delivery as distinct layers. The curriculum is the learning outcomes, explanations, activities and assessments. The presentation includes branding and layout. The delivery layer includes LMS navigation, native activities, completion tracking and integrations.

1. Inventory the cartridge and editable sources. Preserve originals, note the source version and check reuse rights.
2. Establish the receiving institution's [starter kit](../../starter-kit/START-HERE.md): brand, audience, approved technology, policies and accessibility requirements.
3. Confirm what the target LMS and version support. If it supports the exported Common Cartridge version, attempt a sandbox import first. Moodle documents Common Cartridge import through its course restore process; Brightspace documents Common Cartridge imports through Import/Export/Copy Components. For other environments verify current vendor documentation and local admin settings before selecting a route.
4. Inspect what transfers. Common Cartridge is not a guarantee of identical rendering, quiz behavior, module structure, conditional release, permissions, custom CSS, JavaScript, DesignPLUS components, LTI configuration, or externally hosted media.
5. If native import is insufficient, extract the authorized editable content and package inventory. An IMSCC is a ZIP archive with a manifest that maps resources. Use a safe local extraction utility; do not execute embedded scripts. Map source objects to target-native equivalents, and rebuild unsupported interactions as accessible HTML or native activities. Use reviewed text, captioned media and semantic structure rather than assuming HTML styling survives unchanged.
6. Localize content and branding. Use deterministic transformations for known tokens and links; use AI-assisted semantic adaptation for local examples and explanations, with change tracking. Do not let AI invent local policies, alter learning objectives without review, or convert binary packages by merely claiming success.
7. Rebuild assessment, completion, access and grading settings when necessary. Validate with local learners and accessibility reviewers. Document losses, replacements and unresolved dependencies.

### Migration mapping worksheet
| Source object | Target object | Import/manual rebuild | Dependency or accessibility concern | Verification |
|---|---|---|---|---|
| Module overview | Target unit/topic | TBD | Navigation and sequencing | Learner view |
| Read/Watch page | Native content page | TBD | Tab behavior; captions and transcripts | Keyboard and reflow |
| Interactive exercise | Native activity or equivalent alternative | TBD | Scripts, embeds, accessibility | Functional test |
| Knowledge check | Native quiz or self-check | TBD | Feedback, item type, scoring | Compare items and outcomes |
| Reflection/journal | Local assignment or portfolio | TBD | Privacy, sharing and completion rules | Submit test work |

Vendor references checked December 6, 2026:
- Moodle 5.2 documentation: https://docs.moodle.org/502/en/IMS_CC
- Brightspace course import/conversion support: https://community.d2l.com/brightspace/kb/articles/4774-course-import-and-course-conversion-support
- Brightspace import instructions: https://community.d2l.com/brightspace/kb/articles/16771-import-export-or-copy-course-components

## Release gate

Check all intended outcomes and items, content completeness, references, links and media, local policy, licensing, branding, keyboard/screen-reader usability, assessments and feedback, learner/teacher roles, completion settings and no unintended personal data. Record LMS product/version, date, reviewer and failures. A successful Canvas import does not establish successful cross-LMS conversion. No transfer tests have yet been performed for the proposed releases.
