# Pi-Co

A personal agentic engineering environment built around [Pi](https://github.com/earendil-works/pi), running inside an isolated [Docker Sandbox](https://github.com/docker/sbx-kits-contrib).

Pi-Co extends the standard Pi setup with:

- **Sandboxed execution:** Runs Pi inside a Docker Sandbox (`sbx`) for an isolated development environment.
- **DeepSeek support:** Additional configuration for using DeepSeek models within Pi.
- **Custom skills:** A personal collection of reusable skills tailored to my agentic engineering workflow.

## Setup

1. Clone this repo:

```bash
git clone https://github.com/rdguzman-dev/pi-co.git pi-co
```

2. Create a custom secret:

```bash
sbx secret set-custom --host api.deepseek.com --env DEEPSEEK_API_KEY --value YOUR_DEEPSEEK_API_KEY
```

3. Run the agent sandbox:

```bash
sbx run ./path/to/pi-co /path/to/example-project
```

> Note: sbx requires relative local kit references to start with `./`

4. (Optional) Create an alias:

```bash
# Example alias for .bashrc or .zshrc
pi-co() {
  sbx run ./path/to/pi-co "${1:-.}"
}
