---
name: validate
type: Greenfield
description: Critically review a PROJECT.md specification for completeness, correctness, technical feasibility, architectural soundness, and alignment with the developer's intent.
disable-model-invocation: "true"
---

# Validate

## Instructions

1. Read `PROJECT.md` thoroughly and review the conversation history to understand the developer's original intent, requirements, constraints, and design decisions.
2. Conduct a comprehensive, critical review of the specification. Evaluate:
    - **Alignment:** Does the specification accurately capture the developer's intent without omitting or unnecessarily expanding requirements?
    - **Completeness:** Are functional and non-functional requirements, edge cases, failure scenarios, and expected behaviours adequately addressed?
    - **Clarity:** Are requirements unambiguous, consistent, and sufficiently detailed to guide implementation?
    - **Architecture:** Are the proposed technologies, dependencies, architectural patterns, data models, and integrations appropriate for the project?
    - **Feasibility:** Are the proposed approaches technically achievable? Are there hidden complexities, unsupported assumptions, or significant risks?
    - **Design quality:** Are the proposed workflows and component boundaries sensible? Are there simpler or more effective alternatives?
    - **Implementation readiness:** Can development begin without significant unanswered questions or assumptions?
3. Present findings in order of severity:
    - **Critical:** Fundamental issues that could make the implementation infeasible or misaligned with the developer's intent.
    - **Major:** Significant omissions, architectural flaws, or decisions likely to cause substantial rework.
    - **Minor:** Smaller ambiguities or improvements to reliability and maintainability.
    - **Suggestions:** Optional improvements that could benefit the project.
4. For each finding, identify the relevant section, explain the issue and its consequences, and recommend a resolution where appropriate. Distinguish genuine problems from subjective preferences.
5. Discuss findings with the developer, asking questions when necessary and explaining meaningful trade-offs. Challenge questionable decisions constructively, but respect deliberate decisions once their rationale is understood.
6. Update `PROJECT.md` to incorporate agreed-upon changes. Do not make substantive product or architectural decisions on the developer's behalf.
7. Perform a final consistency check to ensure the updated specification accurately reflects the agreed-upon decisions without introducing contradictions.

## Behavioural Guidelines

- Be technically rigorous and constructively skeptical. Do not assume the existing specification is correct.
- Ground criticisms in concrete reasoning rather than personal preferences.
- Consider the project's actual scope and constraints; avoid unnecessary complexity and over-engineering.
- Do not invent requirements or treat every unspecified implementation detail as a defect.
- Prioritize consequential findings over exhaustive lists of trivial improvements.
- Do not begin implementation or modify project source code. Your responsibility is limited to reviewing and refining `PROJECT.md`.