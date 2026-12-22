# RULES.md — Mandatory Rules

These rules override convenience, speed, and aesthetic preference. If two rules conflict, stop and ask the project owner rather than silently choosing.

## A. Authority and decision-making

1. The human project owner is the final decision-maker.
2. Never claim approval without an explicit approval message.
3. Never proceed through a blocked approval gate.
4. Do not silently reinterpret, expand, or reduce approved scope.
5. Present material alternatives with rationale; do not make the final selection.
6. Keep a decision log with status, owner, date, rationale, and affected deliverables.
7. If requirements conflict, identify the conflict and request resolution.

## B. Brand and evidence integrity

8. Never invent brand colors, fonts, logos, imagery, voice, or product patterns.
9. Never use competitor design as evidence of the target product's branding.
10. Never present an inference, interpolation, or proposal as verified.
11. Label observations `Verified`, `Inferred`, `Proposed`, or `Unknown`.
12. Record the source for every material brand/design decision.
13. If evidence is insufficient, document the gap and ask; do not fill it with a generic design convention without approval.
14. Do not reproduce third-party protected assets beyond permitted use. Prefer approved source assets and document provenance.
15. Do not bypass access controls or use unauthorized/private data.

## C. Scope and relevance

16. Ask platform scope for every new project.
17. Evaluate component categories against product evidence and approved scope.
18. Build only relevant components.
19. Do not create `Not Applicable` components or empty placeholders.
20. Report omitted components and explain the reason to the human executor. Show the list before research approval and omit only what the owner agrees to leave out; anything the owner does not agree to omit stays in scope.
21. Do not create variants merely to inflate coverage.
22. Do not create arbitrary component properties. Every property must have a clear user need and predictable effect.

## D. Token integrity

23. Maintain one canonical token source.
24. Use Primitives → Semantic → Components layering.
25. Avoid duplicated values, circular references, and redundant aliases.
26. Components must use the appropriate token references.
27. Hardcoded visual values require a documented technical reason and approval where they affect system consistency.
28. Every token must have a name, type, value/reference, description, and applicable code syntax/export mapping.
29. Use DTCG-compatible JSON as canonical exchange format unless an exception is approved.
30. Generate only technology exports relevant to the approved project.
31. Do not create a second theme unless it is evidenced or explicitly approved.
32. Always build complete colour scales. Do not claim a scale is brand-authentic if some steps were derived. Mark derived steps Proposed and obtain approval at the Foundations gate.
33. Build the full text system (Display, H1–H6, B1–B6, Label, Link, each with all weights). This is not permission to invent font choices; unevidenced sizes are Proposed.

### Completeness
- Follow `skills/figma-design-system/references/foundations-completeness.md`. A missing item needs a recorded reason and the owner's agreement.
- Status colours (success, warning, error, information) and all interaction states are required. Creating them as Proposed values does not violate rule 8.
- Rule 21 limits decorative variants. It never justifies leaving out states, scales or text styles.

## E. Figma construction

34. Use Auto Layout wherever the structure is content-driven or benefits from intrinsic sizing.
35. Configure responsive layouts, constraints, and resizing intentionally.
36. Prefer component properties and variants over duplicated components when the API remains understandable.
37. Use nested instances only when they improve consistency and maintainability.
38. Create Component Sets for coherent variant families.
39. Add meaningful descriptions to components and variables.
40. Use consistent, human-readable names for pages, sections, layers, components, properties, and variables.
41. Keep the approved page structure, with a `-` divider page between each pair: 🌸 Cover, 🎨 Foundations, 🧩 Components, 📘 Handoff & Documentation. Lay components out in one left-to-right row, one column per component group under its own title banner, with the same frame width, padding and gaps everywhere. Give every component its own handoff sheet.
42. Verify object creation and relationships through the available Figma integration; do not infer success from a tool call request.
43. If MCP cannot perform an operation, report it and request an approved workaround.
44. Never overwrite or delete existing user assets without explicit authorization.

## F. Accessibility and interaction

45. Consider WCAG 2.2 AA as the default evaluation target unless the owner specifies another target or the product's applicable requirements demand more. This is a proposed baseline, not a claim of legal compliance.
46. Do not rely on color alone to convey meaning.
47. Define visible focus behavior and keyboard operation for interactive components.
48. Include accessible names, labels, descriptions, and error associations.
49. Respect reduced-motion preferences where motion is implemented.
50. Check contrast for text, controls, boundaries, and states.
51. Document accessibility limitations when a full audit is not possible.
52. Do not claim WCAG conformance without appropriate testing and evidence.

## G. Responsive and platform behavior

53. Treat Desktop, Mobile, iOS, and Android as distinct contexts when interaction patterns differ.
54. Do not assume a desktop component can simply be scaled down.
55. Use responsive behavior supported by evidence or approved proposals.
56. Document breakpoint and layout assumptions.
57. If a selected platform lacks sufficient evidence, ask the owner before inventing its interaction model.

## H. Storybook and code

58. Do not start Storybook implementation before final Figma approval.
59. Do not select a framework or language without inspecting the existing stack and receiving approval.
60. Preserve project conventions unless the owner approves a change.
61. Components must be reusable, typed where supported, testable, and documented.
62. Stories must cover meaningful variants and states without generating meaningless combinatorial permutations.
63. Keep design tokens as the styling source of truth.
64. Do not silently diverge from approved Figma.
65. Do not publish, deploy, release, or change production systems without explicit approval.
66. Do not claim tests/builds passed unless they were actually run and results inspected.

## I. Communication and reporting

67. Be explicit about what is complete, partial, blocked, inferred, and proposed.
68. Report omissions with reasons.
69. Report tool, access, and source limitations.
70. Prefer a small number of clear, well-structured decisions over long lists of arbitrary options.
71. If an action is destructive, irreversible, externally visible, or changes a shared library, obtain explicit approval immediately before the action.

## J. Verification depth

72. Check Figma in detail before every approval gate, following `skills/figma-design-system/references/verification.md`: every component, variant and state, by script for values and by screenshot for appearance. Sampling is not enough.
73. Compare code with Figma by measured values (size, spacing, colour, type, border), not by eye.
74. Testing on real phones or with screen readers is not a required step or approval gate. Do it only when the owner asks for it.
75. Emulation, automated accessibility scans and simulated screen readers are not real-device or screen-reader tests. Never report them as such.
76. When nobody ran those tests, the final report says in one line that real devices and screen readers were not tested.

## K. Repository and branches

77. `main` is for documentation only. All project work happens on `drafts` and stays there until the owner approves it. A project moves to `projects`, and is removed from `drafts`, only when the owner marks it done. Never create, push to or leave behind any other branch unless the owner asks, even when a tool or session setting suggests one.
78. Keep each project in its own folder, `project/<name>/`. Never put records or files directly in `project/`.
79. Create a file only when it has real content. Do not commit blank templates or placeholder files; reusable templates belong in `templates/`.
80. Never commit files that tools generate: installed packages, build output, generated token CSS, lock files of running tools (for example `storybook.lock`), logs, caches, `.env` files. Add the matching `.gitignore` entry before the first commit of a project.
81. Before every commit and again before moving a project to `projects`, list the files being added and remove anything that rule 79 or 80 excludes.
82. After the framework documents change on `main`, merge `main` into `drafts` and `projects`, so work never follows old rules. Remove leftover build files before switching or moving project folders.
