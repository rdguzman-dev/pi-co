# Issues

Create GitHub Issues with `gh issue create`.

## Type

Every GitHub Issue carries exactly one of the following type labels:

- `🐛 bug`: existing behavior is wrong.
- `📘 docs`: documentation only.
- `♻️ refactor`: internal change that keeps behavior the same.
- `✨ feature`: a new capability.

## Titles

A title describes the change and has no type prefix. The type label covers the
type, so `Add Anthropic provider support` is right and `feat: add Anthropic
provider support` is wrong. Write the title in the imperative mood, same as a
commit subject.

## Descriptions

Keep the description brief, but include what a maintainer or their agent needs
to act on it: the problem or goal, the code it applies to, and any known
constraints. Leave out background that the referenced code or docs already
provide. Surround code-like identifiers in back ticks.
