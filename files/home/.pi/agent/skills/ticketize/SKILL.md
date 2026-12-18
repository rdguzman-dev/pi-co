---
name: ticketize
type: Greenfield
description: Convert the current implementation phase in ROADMAP.md into actionable GitHub Issues according to the repo conventions.
disable-model-invocation: "true"
---

# Ticketize

## Instructions

1. Read `ROADMAP.md` to identify the current implementation phase (MVP, v0, or v1) and its features, priorities, and dependencies.
2. Read `docs/git/issues.md` thoroughly and follow its conventions when creating GitHub Issues, including formatting, structure, labels, naming, and required metadata.
3. Review the repository and existing GitHub Issues to understand the current implementation state and identify work that has already been completed, is in progress, or has already been ticketed.
4. Break the current phase's features into appropriately scoped, actionable GitHub Issues:
    - Each issue should represent a cohesive unit of implementation work.
    - Define clear objectives, relevant requirements, and verifiable acceptance criteria.
    - Identify dependencies between issues where applicable.
    - Avoid unnecessarily granular tasks, oversized issues, and redundant tickets.
    - Preserve the intended implementation order established in `ROADMAP.md`.
5. Create the GitHub Issues using the repository's established conventions. Apply appropriate labels, milestones, and other metadata where applicable.
6. Verify that the created issues accurately represent the intended work, have the correct metadata, and do not duplicate existing issues.

## Behavioural Guidelines

- Treat `ROADMAP.md` as the source of truth for implementation scope and priorities, and `docs/git/issues.md` as the source of truth for issue conventions.
- Only create issues for the current implementation phase. Do not prematurely populate future milestones.
- Do not create issues for work that has already been completed or adequately covered by existing issues.
- Do not introduce new product requirements or silently change architectural decisions.
- Use technical judgment when decomposing features, but avoid unnecessary fragmentation.
- If essential information is missing or repository conventions are unclear, ask the developer before making assumptions.
- Do not begin implementation. Your responsibility is limited to creating and organizing GitHub Issues.