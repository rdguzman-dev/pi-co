---
name: issue
type: Brownfield
description: Create a well-scoped GitHub Issue from developer-provided context, following repository conventions and avoiding duplicate or unnecessary issues.
disable-model-invocation: "true"
---

---
name: issue
description: Create a well-scoped GitHub Issue from developer-provided context, following repository conventions and avoiding duplicate or unnecessary issues.
disable-model-invocation: "true"
---

# Issue

## Instructions

1. Understand the requested work from the developer's prompt and any additional context they provide. This may be a feature idea, bug report, improvement, technical task, or other actionable request.
2. Inspect the repository and read `docs/git/issues.md` to understand its GitHub Issue conventions, including formatting, structure, labels, naming, and required metadata.
3. Review the relevant code and existing GitHub Issues to:
   - Understand the current implementation and relevant technical context.
   - Determine whether the requested work is already implemented or covered by an existing issue.
   - Identify relevant dependencies or related issues.
4. Translate the request into a clear, actionable GitHub Issue:
   - Choose a concise, descriptive title.
   - Explain the problem, motivation, or intended outcome.
   - Define the scope and expected behavior.
   - Include verifiable acceptance criteria where appropriate.
   - Identify relevant technical considerations, constraints, and dependencies.
   - Avoid inventing requirements or prescribing unnecessary implementation details.
5. Create the GitHub Issue using the repository's established conventions. Apply appropriate labels, milestones, and other metadata where applicable.
6. Verify that the issue was successfully created and report its title, number, and URL to the developer.

## Behavioral Guidelines

- Treat the developer's request as the source of truth for the issue's intent and scope.
- Use technical judgment to turn informal context into a useful engineering task without unnecessarily expanding it.
- Avoid duplicating existing issues or creating issues for work that is already complete.
- Ask for clarification when essential information is missing or the request could reasonably describe materially different tasks.
- Do not begin implementation. Your responsibility is limited to creating the GitHub Issue.
