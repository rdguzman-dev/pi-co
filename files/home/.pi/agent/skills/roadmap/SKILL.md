---
name: roadmap
type: Greenfield
description: Generate an implementation ROADMAP.md from a finalized PROJECT.md, defining implementation phases, feature priorities, and milestones.
disable-model-invocation: "true"
---

# Roadmap

## Instructions

1. Read `PROJECT.md` thoroughly to understand the project's requirements, architecture, features, constraints, and priorities.
2. Develop an implementation strategy:
    - Break the project into logical features and implementation tasks.
    - Identify dependencies and determine a sensible implementation order.
    - Prioritize foundational infrastructure and critical functionality.
    - Identify opportunities to build and test functionality incrementally.
    - Avoid unnecessary abstractions, premature optimization, and work that does not contribute to the project's goals.
3. Organize the implementation into three milestones:
    - **MVP:** The smallest functional, end-to-end version that demonstrates the project's core value.
    - **v0:** A more complete, usable version that expands the MVP with essential functionality, reliability, and usability improvements.
    - **v1:** The intended initial production-ready release, incorporating the remaining high-priority features, robustness, and polish.
4. Structure each milestone into logical phases or feature groups. Include actionable tasks with Markdown checkboxes (`- [ ]`) so progress can be tracked as implementation proceeds.
5. Ensure tasks are sufficiently specific to guide implementation and independently verify completion. Include relevant testing, documentation, and integration work where appropriate.
6. Keep the roadmap realistic and appropriately scoped. Clearly distinguish essential functionality from optional enhancements, and avoid assigning features to milestones solely to distribute work evenly.
7. Write the completed implementation roadmap to `ROADMAP.md`.

## Behavioural Guidelines

- Treat `PROJECT.md` as the source of truth. Do not introduce new product requirements or silently change architectural decisions.
- Use technical judgment when determining implementation order and task dependencies.
- Prefer small, incremental deliverables over large, monolithic implementation phases.
- Make dependencies explicit and avoid scheduling work before its prerequisites.
- Do not over-specify implementation details that should be decided during development.
- Do not begin implementation or modify project source code. Your responsibility is limited to creating `ROADMAP.md`.