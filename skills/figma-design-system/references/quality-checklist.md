# Figma Quality Checklist

## Structure
- [ ] Correct page order, names, emoji and divider pages.
- [ ] Cover page canvas colour matches the cover frame.
- [ ] Cover includes project scope and source summary.
- [ ] Foundations includes relevant styles, variables, and token documentation.
- [ ] Components grouped and navigable.
- [ ] Components sit in one row, one column per group, each under its own title banner.
- [ ] All banners and spec frames share one width; section padding and gaps are identical everywhere (checked by script).
- [ ] Every created component has its own handoff sheet, with untested behaviour labelled as proposed.

## Evidence and approvals
- [ ] Every material decision has evidence or approval.
- [ ] Verified/Inferred/Proposed/Unknown labels are accurate.
- [ ] No competitor-derived brand attributes.
- [ ] No unapproved proposals implemented.
- [ ] Omitted components have reasons, and the owner agreed to each omission before research approval.

## Completeness (see foundations-completeness.md)
- [ ] Every colour family has its full scale; status families exist.
- [ ] Semantic colour matrix covers every role and state, or gaps are explained.
- [ ] Text styles cover every group, level and weight.
- [ ] Token index is generated and matches Figma.
- [ ] Coverage report included in the gate package.

## Tokens
- [ ] Primitives → Semantic → Components hierarchy.
- [ ] No missing/circular references.
- [ ] No unnecessary duplicate tokens.
- [ ] Component values use token references.
- [ ] Every token has description and code syntax/export mapping.
- [ ] DTCG source and Figma mapping are consistent.
- [ ] Theme and responsive modes match approved scope.

## Components
- [ ] Rational properties and variants.
- [ ] Relevant states represented.
- [ ] Auto Layout used where appropriate.
- [ ] Constraints/resizing are intentional.
- [ ] Responsive/platform behavior documented.
- [ ] Nested instances and component sets are used appropriately.
- [ ] Names and descriptions are meaningful.

## Accessibility
- [ ] Contrast reviewed.
- [ ] Focus states documented.
- [ ] Keyboard behavior considered.
- [ ] Labels and accessible names considered.
- [ ] Color is not the sole signal.
- [ ] Limitations and untested criteria disclosed.

## Verification
- [ ] Detailed check in `verification.md` completed for every component, with counts and gaps reported.
- [ ] Actual Figma output inspected.
- [ ] Links and references work where verifiable.
- [ ] No unsupported operation claimed as complete.
- [ ] Final approval recorded.
