# Pi-Co

A personal agentic engineering environment built around [Pi](https://github.com/earendil-works/pi), running inside an isolated [Docker Sandbox](https://github.com/docker/sbx-kits-contrib).

Pi-Co extends the standard Pi setup with:

- **Sandboxed execution:** Runs Pi inside a Docker Sandbox (`sbx`) for an isolated development environment.
- **Custom LLM provider support:** Additional configuration for DeepSeek, Mistral, and OpenAI (API) models.
- **Custom skills:** A personal collection of reusable skills tailored to my agentic engineering workflow.

## Setup

1. Clone this repo:

```bash
git clone https://github.com/rdguzman-dev/pi-co.git pi-co
```

2. Create a custom secret:

```bash
sbx secret set <provider>
```

3. Run the agent sandbox:

```bash
sbx run ./path/to/pi-co /path/to/example-project
```

> Note: sbx requires relative local kit references to start with `./`

4. (Optional) Set a GitHub personal access token (PAT):

```bash
sbx secret set github
```

5. (Optional) Create an alias:

```bash
# Example alias for .bashrc or .zshrc
pi-co() {
  sbx run ./path/to/pi-co "${1:-.}"
}
```

## Configuration

### LLM Providers

To add support for another LLM provider, edit `spec.yaml` to add the
corresponding hostname under `permissions.network.allow`, along with the
required credentials as its own service under `credentials`. Then, set a custom
secret using:

```bash
sbx secret set <provider>
```

Pi-Co defaults to `mistral/mistral-5-flash` at `high` thinking when
`MISTRAL_API_KEY` is configured. The kit bundles a temporary entry in
[`files/home/.pi/agent/models.json`](files/home/.pi/agent/models.json) because
Pi 1.10.0's bundled catalog does not include Flash. The entry extends the
built-in Mistral provider without needing to fetch a catalog from `pi.dev`.
Remove the entry once the Pi catalog available to the sandbox includes
`mistral-5-flash`.

Run `bash tests/mistral-catalog.sh` to check that the offline catalog lists
Flash alongside the bundled Mistral models. It does not need a real API key.
To smoke-test the startup default with credentials configured, run this inside
the sandbox and check that the session shows `mistral-5-flash` at `high`:

```bash
pi --offline --no-session --no-tools 'Reply with OK.'
```

`--offline` skips startup network operations, but the prompt still calls Mistral.

### Extensions, Skills, & Themes

Custom extensions, skills, and themes all live under `files/home/.pi/agent/`.
Extensions installed via npm are declared in `spec.yaml` under
`setup.files.content`.

### Skill Model Routing

Skills can request a preferred provider, model, and thinking level through the
skill routing extension (`files/home/.pi/agent/extensions/skill-models.ts`).
Configure it in `files/home/.pi/agent/skill-models.json` (mounted as
`~/.pi/agent/skill-models.json` in the sandbox):

```json
{
  "formalize": {
    "provider": "deepseek",
    "model": "deepseek-flash",
    "thinkingLevel": "high"
  }
}
```

Each top-level key is a skill name. `provider` and `model` must be set
together, and `thinkingLevel` accepts one of `off`, `minimal`, `low`, `medium`,
`high`, `xhigh`, or `max`. The effective level is clamped to what the selected
model actually supports. A skill entry may omit `thinkingLevel`, or configure
only a thinking level on its own without `provider` or `model`.

Routing applies to explicit `/skill:<name>` commands and when the model loads a
skill's `SKILL.md`. Skills without an entry leave the session unchanged. After
the skill's run finishes, the provider, model, and thinking level revert to
what was selected before the skill was invoked. Unavailable models,
unconfigured authentication, and invalid entries produce a warning and leave
the current selection in place.
