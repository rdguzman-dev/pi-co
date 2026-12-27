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

3. Enable host clipboard text copy:

```bash
sbx settings set clipboard.textCopy true
```

Pi's fullscreen copy-on-select writes through the sandbox's `wl-copy` shim.
Docker Sandbox blocks that shim from changing the host clipboard by default, so
copying fails with `Clipboard unavailable` until this host-side permission is
enabled. The setting persists on the host and applies to existing and newly
created sandboxes. Installing `wl-clipboard` in the sandbox does not replace the
shim or grant host clipboard access. On a Linux host, copying also requires a
graphical session and a clipboard tool such as `wl-copy` for Wayland or `xclip`
for X11.

4. Run the agent sandbox:

```bash
sbx run ./path/to/pi-co /path/to/example-project
```

> Note: sbx requires relative local kit references to start with `./`

5. (Optional) Set a GitHub personal access token (PAT):

```bash
sbx secret set github
```

6. (Optional) Create an alias:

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
    "provider": "mistral",
    "model": "mistral-5-flash",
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

### Fullscreen Prompt Navigation

Pi-Co binds `Ctrl+Tab` to jump forward through the fullscreen transcript to
the next user prompt or final assistant response, skipping intermediate
thinking blocks, tool calls, and tool results. Navigation follows the rendered
transcript, so it works in both live and resumed conversations. Repeated
presses stop at the last marked message, and reverse navigation stops at the
first.

| Action | Shortcut |
| --- | --- |
| Jump to next prompt or final response | `Ctrl+Tab`, `Ctrl+Shift+Down`, `Ctrl+Down` |
| Jump to previous prompt or final response | `Ctrl+Shift+Up`, `Ctrl+Up` (`Ctrl+Up` on Windows and WSL) |

Prompt navigation applies only in fullscreen mode (`tuiMode` defaults to
`fullscreen`). Regular terminal mode, `Tab` completion, and existing
keybindings are unchanged. `Ctrl+Tab` requires a terminal that reports it as a
distinct key event, such as one using the Kitty keyboard protocol. In terminals
that send plain `Tab` for `Ctrl+Tab`, use `Ctrl+Down` or enable extended key
reporting.
