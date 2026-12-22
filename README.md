# Design System Generator

A Claude Code project framework for researching an existing product, creating an evidence-based Figma design system, and implementing an approved component library in Storybook.

## Quick start

1. Copy this directory into the root of a new project repository.
2. Configure and verify the required Claude Code integrations: browser/research access, Figma MCP, and any project-specific development tools.
3. Start Claude Code in the repository.
4. Ask Claude to begin a new Design System project.
5. Complete Discovery and approve each decision gate before implementation.

Read `CLAUDE.md` first. It is the entry point and delegates detailed requirements to `INSTRUCTIONS.md`, `RULES.md`, `WORKFLOW.md`, and the two Skills.

## Branches

| Branch | Holds |
|---|---|
| `main` | The framework documents only |
| `drafts` | Projects in progress, each in `project/<name>/` |
| `projects` | Finished, approved projects |

The rules for what may be committed are in `RULES.md`, section K.

## Important

- This framework does not itself install or configure MCP servers.
- Claude must inspect the tools actually available in the current environment and must not invent tool names, capabilities, or successful actions.
- Figma operations must be performed through the available authorized Figma integration. If an operation is unsupported, Claude must report the limitation and request an approved alternative.
- Storybook technology is selected per project after Discovery and explicit approval.
- All documentation in this package is written in English for consistency and reuse.
