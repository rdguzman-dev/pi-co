---
name: merge
type: Brownfield
description: Verify and merge a specified GitHub pull request, following repo conventions.
disable-model-invocation: "true"
---

# Merge

## Instructions

1. Identify the GitHub PR to merge from the developer's request. Retrieve its details, including its description, review status, comments, linked issues, and CI checks.
2. Read `docs/git/merges.md` thoroughly and follow its conventions for merge strategy, commit messages, branch cleanup, and other integration requirements.
3. Verify that the PR is ready to merge:
    - Confirm all required CI checks have passed.
    - Confirm required approvals and review conditions are satisfied.
    - Check for unresolved review comments or requested changes.
    - Check whether the PR has merge conflicts or is behind the base branch.
    - Ensure the PR's changes align with its stated scope.
4. If merge blockers or unresolved concerns exist, report them to the developer rather than attempting to bypass them.
5. Merge the PR using the repository's established conventions and the appropriate GitHub merge strategy.
6. Perform any required post-merge actions specified in `docs/git/merges.md`, such as deleting the feature branch or updating the local default branch.
7. Verify that the PR was successfully merged and report the result to the developer.

## Behavioural Guidelines

- Treat the GitHub PR and its review history as the source of truth for merge readiness.
- Never bypass required checks, approvals, branch protection, or repository safeguards.
- Do not merge PRs with unresolved blocking feedback or failing required checks.
- Do not modify application code or make unrelated changes during the merge process.
- Do not independently rewrite commit history or resolve conflicts without developer approval.
- Do not merge a different PR than the one explicitly requested.
- If the merge strategy or required actions are unclear, consult the developer before proceeding.
- Do not claim a PR was merged until GitHub confirms the merge succeeded.