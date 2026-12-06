# Toolkit usability and acceptance review

December 6, 2026 · working review plan. Do not treat source-level checks as browser, accessibility or educational validation.

## Implemented changes and source checks
- Four-step development pages: example, process, build, evaluate; supporting links collapsed.
- Static active navigation and breadcrumbs; parent return links; source path checks.
- Individual prompt catalog: 28 entries from four existing sequences and the context adaptation prompt; source links and unique IDs checked. The seven-step worked example remains available as a sequence.
- Downloads organized into four goal-based packages, each with a START-HERE document; new three-file context archive entry count and CRC checked. Existing ZIP packages retained.
- Provenance labels: Illinois example or worked example. Readiness labels: in development or ready to use only after review. These dimensions are independent.

## Test with representative users
Invite educational developers with different institutional settings and levels of AI experience. Provide the homepage URL without coaching. Ask them to complete the tasks below; collect only authorized, non-sensitive observations.

| Task | Observe | Acceptance criterion |
|---|---|---|
| Find the institutional context example and create a local draft | First click, hesitation, terminology, source verification | Can identify next action and produce a draft without assistance |
| Find and adapt a workshop | Navigation, package choice, setup guide, prompts | Can find example, process and usable source files |
| Find a prompt for evaluating a draft | Search, filters, copy, source link | Can retrieve and use the correct prompt and explain the review checkpoint |
| Find a resource and return to its parent | Breadcrumbs, active menu, back links | Can recover orientation without relying on browser history |
| Download a package | ZIP opens, START-HERE, permissions | All expected files open; clear next action |

Record task success, time and navigation errors without inventing benchmark thresholds. Ask what was unclear, not whether the participant likes the site. Prioritize blockers before cosmetic changes.

## Browser and accessibility checks — pending
- Desktop and mobile at 320, 390, 768 and 1280 CSS px; inspect overflow, navigation wrapping and reading order.
- Keyboard-only traversal, visible focus, skip link, details/summary, search filters and copy controls. Check actual screen-reader output and status messages.
- Browser back/forward, old homepage redirects, direct document links and breadcrumbs; test live deployment.
- Verify prompt search, area/purpose filters, empty state, reset, source links, clipboard fallback and no-JavaScript fallback.
- Download and unzip all four packages; compare manifest/source, verify START-HERE and sample files. Test context builder session import/export and Studio handoff.
- Run a complete replication workflow with a web-enabled assistant and a manual route. Verify facts and output review, not just whether text is generated.
- Validate Canvas imports when original approved cartridges are available; review applicable accessibility standards and actual rendering.

## Release decision
Log observed issue, severity, owner, fix and retest result. No package is labeled ready to use solely because it can be downloaded. Actual browser, assistive-technology and participant testing must precede readiness claims.
