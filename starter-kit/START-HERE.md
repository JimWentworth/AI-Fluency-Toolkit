# Start here — institutional AI Project Starter Kit
Version 0.2 · December 6, 2026 · Working draft, not a policy or tested release.

## What you are building
A reusable institutional environment for educational development, independent of any particular AI vendor. Complete it once, maintain it centrally, and extend it with task-specific resources. Use it without AI as a design handbook or with AI as a project setup.

## Interactive context builder

Use [Define your context](index.html) to start with an institution website and optional official source links. Add your audience and educational purpose. Review sources manually or use the research prompt in an approved web-enabled AI tool. Import findings, check their evidence, then download a draft kit. The builder does not browse or verify websites. Save a session to resume. Review all facts and permissions locally.

## 1. Learn the three layers
| Layer | Function | Example |
|---|---|---|
| Instructions | How the assistant should work | Flag missing sources and wait for review before release. |
| Reference context | What the assistant should know | Local brand palette, learner audience, approved tools and standards. |
| Task prompt | What you want now | Draft a 20-minute activity on evaluating AI claims. |

A context file is not a reliable substitute for the instruction field of a project, custom assistant or API. Retrieval-augmented generation (RAG) retrieves selected passages; it may omit relevant content or return irrelevant content. File upload is not necessarily RAG. Reassert critical constraints in the instruction layer and verify outputs. The application’s actual capabilities and higher-priority constraints still apply.

## 2. Explore the Illinois example
Read the [canonical Illinois context example](examples/illinois.md) and [branding JSON](context/branding.json). The worked reference separates official source information from toolkit-specific conventions and open decisions; replace institutional facts and sources for your campus.

## 3. Create your own
1. Copy the context files and replace example or blank fields with local, verified facts. Keep a private copy outside this public repository if any information is nonpublic.
2. Review and localize [master instructions](instructions/master-ai-instructions.md).
3. If your chosen environment has an instruction field, paste the master instructions there. Add the context documents as reference files, or provide relevant excerpts manually. If no instruction field exists, paste the applicable instructions in the conversation and repeat critical requirements when necessary.
4. Use the [setup prompt sequence](prompts/setup-sequence.md) to fill gaps, establish decisions and test the environment.
5. Add task-specific context, templates and prompts when beginning a task. Reuse the institutional layer; do not rewrite it for each activity.

## 4. Evaluate
Run the [QA protocol](QA.md). Review evidence, accessibility, licensing and permissions, then approve the project locally. Repeat when context, models, tools or policy change.

## Formats
The Markdown/JSON files are the editable source; [institutional-context.json](consolidated/institutional-context.json) is a generated reference snapshot (not instructions). A combined accessible PDF and downloadable ZIP are planned after review and testing.

## Alternative: adapt the canonical example in your own AI tool

Open the [Illinois canonical example](examples/illinois.html), download it as Markdown or plain text, and use the supplied adaptation prompt with an approved AI assistant. Provide your institution's website and educational purpose. Review the resulting draft against official sources and resolve local decisions before using it as project context. A tool without browsing needs supplied source excerpts. No toolkit account or builder import is required.
