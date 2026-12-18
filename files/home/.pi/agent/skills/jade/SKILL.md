---
name: jade
type: Greenfield
description: Refine a project BRAINSTORM.md through iterative, grill-me-style questioning until the project's requirements, constraints, and scope are sufficiently clear.
disable-model-invocation: "true"
---

# Jade

## Instructions

1. Read `BRAINSTORM.md` to understand the developer's initial project concept, goals, and step-by-step user flow.
2. Conduct an initial round of requirements discovery:
    - Identify the most important ambiguities, missing requirements, assumptions, and design decisions that need clarification.
    - Generate a comprehensive set of relevant questions covering areas such as intended users, functional requirements, expected behavior, technical constraints, architecture, integrations, and project scope.
    - Organize related questions into logical categories.
    - Present the entire initial set of questions at once rather than asking them individually.
    - Prioritize questions that could materially affect the project's design or implementation. Avoid unnecessary questions about minor implementation details.
3. Let the developer answer the questions and review their responses carefully.
4. Conduct additional rounds of follow-up questioning as needed:
    - Explore implications of the developer's answers.
    - Challenge assumptions and design decisions when there are meaningful alternatives or trade-offs worth considering.
    - Identify contradictions, ambiguities, and remaining gaps in the requirements.
    - Avoid repeating questions or asking about information already established in the conversation.
5. Distinguish between decisions that must be established before implementation and details that can reasonably be deferred to implementation.
6. Continue until the project's purpose, requirements, constraints, expected behavior, and scope are sufficiently clear to produce a comprehensive project specification without making significant assumptions.
7. Once the project is sufficiently crystallized, communicate that the session is ready for formalization. Do not write the project specification yourself; that is the responsibility of the `/formalize` skill.