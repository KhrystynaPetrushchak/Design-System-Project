# Detailed Figma verification

Run this before each component approval and again before final Figma approval. Cover every component, variant and state. Report counts, not impressions.

## By script
- Every fill, stroke, radius, padding, gap and size is bound to a token, or the exception is listed.
- Every text layer uses a text style, and every font renders its characters (check currency signs and Cyrillic).
- Text contrast on its real background, and 3:1 for icons, control borders and focus rings.
- Every planned variant and state exists; none are duplicated; names follow one pattern.
- Component properties work: change each one on an instance and confirm the result.
- No layer is clipped, overflowing, zero-sized, hidden by mistake or left detached.
- Sizes and spacing match the tokens at every size; touch targets reach the minimum.
- Frame widths, padding and gaps on each page are identical.
- Token values in Figma match the exported files.

- Every mobile component fits a 360 wide screen; a wider one is reported before approval, not found in code.

## By screenshot
- Look at every component sheet at a readable scale, on every background it supports.
- Look at long text, Ukrainian and English, empty, error and loading content.
- Open each handoff sheet and confirm it matches the component.

## Report
List what was checked with counts, what failed, what was fixed, and what was not checked and why.
