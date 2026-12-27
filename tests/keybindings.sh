#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
agent_dir="$repo_root/files/home/.pi/agent"
pi_package_dir=$(dirname "$(dirname "$(dirname "$(readlink -f "$(command -v pi)")")")")

node --input-type=module - "$agent_dir" "$pi_package_dir" <<'NODE'
import assert from "node:assert/strict";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [agentDir, packageDir] = process.argv.slice(2);
const { KeybindingsManager } = await import(
	pathToFileURL(join(packageDir, "dist/core/keybindings.js")).href
);

const keybindings = KeybindingsManager.create(agentDir);
assert.equal(keybindings.getLoadError(), undefined);

assert.deepEqual(keybindings.getKeys("tui.altScreen.nextPrompt"), [
	"ctrl+tab",
	"ctrl+shift+down",
	"ctrl+down",
]);
assert.equal(keybindings.matches("\x1b[9;5u", "tui.altScreen.nextPrompt"), true);
assert.equal(keybindings.matches("\x1b[1;6B", "tui.altScreen.nextPrompt"), true);
assert.equal(keybindings.matches("\x1b[1;5B", "tui.altScreen.nextPrompt"), true);
assert.equal(keybindings.matches("\t", "tui.altScreen.nextPrompt"), false);

assert.deepEqual(keybindings.getKeys("tui.altScreen.previousPrompt"), [
	"ctrl+shift+up",
	"ctrl+up",
]);
assert.deepEqual(keybindings.getKeys("tui.input.tab"), ["tab"]);
assert.deepEqual(keybindings.getConflicts(), []);

console.log("Keybindings map Ctrl+Tab to next prompt and preserve existing shortcuts.");
NODE
