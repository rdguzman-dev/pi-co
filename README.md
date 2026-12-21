# Pi-Co

A personal agentic engineering environment built around [Pi](https://github.com/earendil-works/pi), running inside an isolated [Docker Sandbox](https://github.com/docker/sbx-kits-contrib).

Pi-Co extends the standard Pi setup with:

- **Sandboxed execution:** Runs Pi inside a Docker Sandbox (`sbx`) for an isolated development environment.
- **DeepSeek support:** Additional configuration for using DeepSeek models within Pi.
- **Mistral support:** Additional configuration for using Mistral models within Pi.
- **OpenAI support:** Additional configuration for using OpenAI models within Pi.
- **Custom skills:** A personal collection of reusable skills tailored to my agentic engineering workflow.

## Setup

1. Clone this repo:

```bash
git clone https://github.com/rdguzman-dev/pi-co.git pi-co
```

2. Create custom secrets:

```bash
sbx secret set-custom --host api.deepseek.com --env DEEPSEEK_API_KEY --value YOUR_DEEPSEEK_API_KEY
sbx secret set-custom --host api.mistral.ai --env MISTRAL_API_KEY --value YOUR_MISTRAL_API_KEY
sbx secret set-custom --host api.openai.com --env OPENAI_API_KEY --value YOUR_OPENAI_API_KEY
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
sbx secret set-custom --host HOSTNAME --env PROVIDER_API_KEY --value YOUR_PROVIDER_API_KEY
```

### Extensions, Skills, & Themes

Custom extensions, skills, and themes all live under `files/home/.pi/agent/`.
Extensions installed via npm are declared in `spec.yaml` under
`setup.files.content`.
