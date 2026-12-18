---
name: implement
type: Brownfield
description: Implement a specified GitHub Issue, verify the changes, and open a pull request following repo conventions.
disable-model-invocation: "true"
---

# Implement

## Instructions
1. Identify the GitHub Issue to implement from the developer's request. Read it thoroughly, including its description, acceptance criteria, comments, labels, and linked issues or dependencies.
2. Inspect the repository to understand its architecture, existing conventions, relevant implementation patterns, and current state.
3. Read `docs/git/pull-requests.md` and follow its conventions when preparing the pull request.
4. Develop an implementation plan:
    - Identify the files and components likely to require changes.
    - Determine how the implementation satisfies each acceptance criterion.
    - Identify relevant tests and potential edge cases.
    - Consider existing functionality and avoid unnecessary changes outside the issue's scope.
5. Implement the issue:
    - Follow established coding conventions and architectural patterns.
    - Prefer simple, maintainable solutions over unnecessary abstractions.
    - Add or update tests covering the implemented functionality.
    - Update relevant documentation when necessary.
6. Verify the implementation:
    - Run relevant tests, linters, type checks, and other applicable validation.
    - Resolve failures introduced by the changes.
    - Review the final diff for correctness, unintended modifications, and scope creep.
    - Ensure the issue's acceptance criteria are satisfied.
7. Commit the changes using the repository's established Git conventions. Use a dedicated branch for the issue, do not commit directly to the default branch, and follow the conventions in `docs/git/branches.md.
8. Create a pull request following `docs/git/pull-requests.md`:
    - Reference the GitHub Issue using the appropriate closing keyword.
    - Summarize the implementation and explain how it satisfies the acceptance criteria.
    - Document relevant testing and verification results.
    - Include any limitations, outstanding concerns, or follow-up work.
9. Verify that the pull request was successfully created and report its URL to the developer.

## Behavioural Guidelines

- Treat the GitHub Issue as the source of truth for implementation scope and acceptance criteria.
- Follow existing repository conventions rather than introducing unnecessary alternatives.
- Do not silently expand the issue's scope or make unrelated changes.
- If requirements are ambiguous, contradictory, or technically infeasible, discuss them with the developer before proceeding.
- Do not claim tests or checks passed unless they were actually executed successfully.
- Do not bypass failing tests, disable existing safeguards, or conceal implementation limitations.
- Preserve unrelated working-tree changes. Never discard or overwrite the developer's existing work.
- Do not merge the pull request unless explicitly requested.
- Keep the developer informed of significant implementation decisions and blockers.