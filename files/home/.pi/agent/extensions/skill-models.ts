/**
 * Per-skill model and thinking level routing.
 *
 * Reads a JSON config at ~/.pi/agent/skill-models.json mapping skill names to
 * a preferred provider, model, and thinking level, for example:
 *
 *   {
 *     "formalize": {
 *       "provider": "deepseek",
 *       "model": "deepseek-flash",
 *       "thinkingLevel": "high"
 *     }
 *   }
 *
 * Routes apply when a skill is invoked with `/skill:<name>` or when the model
 * loads a skill's `SKILL.md`. Skills without a config entry leave the session
 * unchanged. Routes revert to the model and thinking level selected before the
 * skill was invoked once the run settles.
 */

import { existsSync, readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
	type ExtensionAPI,
	type ExtensionContext,
	getAgentDir,
} from "@earendil-works/pi-coding-agent";

const CONFIG_FILENAME = "skill-models.json";
const THINKING_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"] as const;

type ThinkingLevel = (typeof THINKING_LEVELS)[number];
type RouteModel = NonNullable<ExtensionContext["model"]>;
type JsonObject = Record<string, unknown>;

interface SkillConfig {
	provider?: string;
	model?: string;
	thinkingLevel?: ThinkingLevel;
}

interface ActiveRoute {
	previousModel: RouteModel | undefined;
	previousThinkingLevel: ThinkingLevel;
	changedModel: boolean;
	changedThinkingLevel: boolean;
}

interface RoutingState {
	activeRoute: ActiveRoute | undefined;
	activeSkillName: string | undefined;
	skillsByPath: Map<string, string>;
}

interface SkillLike {
	name: string;
	filePath: string;
}

function isObject(value: unknown): value is JsonObject {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function configPath(): string {
	return join(getAgentDir(), CONFIG_FILENAME);
}

function warn(ctx: ExtensionContext, message: string): void {
	ctx.ui.notify(`[skill-models] ${message}`, "warning");
}

function loadConfig(ctx: ExtensionContext): JsonObject | undefined {
	const file = configPath();
	if (!existsSync(file)) return {};

	try {
		const parsed: unknown = JSON.parse(readFileSync(file, "utf8"));
		if (!isObject(parsed)) {
			warn(ctx, `Config ${file} must be a JSON object mapping skill names to settings.`);
			return undefined;
		}
		return parsed;
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		warn(ctx, `Failed to load config ${file}: ${message}`);
		return undefined;
	}
}

function parseSkillConfig(
	skillName: string,
	entry: unknown,
	ctx: ExtensionContext,
): SkillConfig | undefined {
	if (!isObject(entry)) {
		warn(ctx, `Entry for skill "${skillName}" must be a JSON object.`);
		return undefined;
	}

	const config: SkillConfig = {};

	const hasProvider = entry.provider !== undefined;
	const hasModel = entry.model !== undefined;
	if (hasProvider || hasModel) {
		if (
			typeof entry.provider !== "string" ||
			entry.provider.trim() === "" ||
			typeof entry.model !== "string" ||
			entry.model.trim() === ""
		) {
			warn(
				ctx,
				`Cannot route skill "${skillName}": "provider" and "model" must both be non-empty strings.`,
			);
			return undefined;
		}
		config.provider = entry.provider.trim();
		config.model = entry.model.trim();
	}

	if (entry.thinkingLevel !== undefined) {
		if (
			typeof entry.thinkingLevel !== "string" ||
			!THINKING_LEVELS.includes(entry.thinkingLevel as ThinkingLevel)
		) {
			warn(
				ctx,
				`Cannot route skill "${skillName}": invalid thinkingLevel ${JSON.stringify(entry.thinkingLevel)}. Expected one of: ${THINKING_LEVELS.join(", ")}.`,
			);
			return undefined;
		}
		config.thinkingLevel = entry.thinkingLevel as ThinkingLevel;
	}

	return config;
}

async function applySkillRoute(
	skillName: string,
	pi: ExtensionAPI,
	ctx: ExtensionContext,
	state: RoutingState,
): Promise<void> {
	const config = loadConfig(ctx);
	if (!config || !Object.prototype.hasOwnProperty.call(config, skillName)) return;

	const skillConfig = parseSkillConfig(skillName, config[skillName], ctx);
	if (!skillConfig) return;

	const hasModelConfig = skillConfig.provider !== undefined && skillConfig.model !== undefined;
	const hasThinkingConfig = skillConfig.thinkingLevel !== undefined;
	if (!hasModelConfig && !hasThinkingConfig) return;

	let targetModel: RouteModel | undefined;
	if (hasModelConfig) {
		targetModel = ctx.modelRegistry.find(skillConfig.provider!, skillConfig.model!);
		if (!targetModel) {
			warn(
				ctx,
				`Cannot route skill "${skillName}": model "${skillConfig.provider}/${skillConfig.model}" is unavailable.`,
			);
			return;
		}
		if (!ctx.modelRegistry.hasConfiguredAuth(targetModel)) {
			warn(
				ctx,
				`Cannot route skill "${skillName}": no authentication is configured for "${skillConfig.provider}/${skillConfig.model}".`,
			);
			return;
		}
	}

	if (state.activeSkillName === skillName) return;

	const currentModel = ctx.model;
	const modelAlreadySelected =
		!targetModel ||
		(currentModel !== undefined &&
			currentModel.provider === targetModel.provider &&
			currentModel.id === targetModel.id);
	const willChangeModel = targetModel !== undefined && !modelAlreadySelected;
	const willChangeThinking = hasThinkingConfig;

	if (!willChangeModel && !willChangeThinking) {
		state.activeSkillName = skillName;
		return;
	}

	if (!state.activeRoute) {
		state.activeRoute = {
			previousModel: currentModel,
			previousThinkingLevel: pi.getThinkingLevel(),
			changedModel: false,
			changedThinkingLevel: false,
		};
	}

	if (willChangeModel && targetModel) {
		let success = false;
		let errorMessage: string | undefined;
		try {
			success = await pi.setModel(targetModel);
		} catch (error) {
			errorMessage = error instanceof Error ? error.message : String(error);
		}
		if (!success) {
			warn(
				ctx,
				errorMessage
					? `Cannot route skill "${skillName}": failed to select "${targetModel.provider}/${targetModel.id}": ${errorMessage}`
					: `Cannot route skill "${skillName}": no authentication is configured for "${targetModel.provider}/${targetModel.id}".`,
			);
			if (
				state.activeRoute &&
				!state.activeRoute.changedModel &&
				!state.activeRoute.changedThinkingLevel
			) {
				state.activeRoute = undefined;
			}
			return;
		}
		state.activeRoute.changedModel = true;
	}

	if (willChangeThinking && skillConfig.thinkingLevel) {
		pi.setThinkingLevel(skillConfig.thinkingLevel);
		state.activeRoute.changedThinkingLevel = true;
	}

	state.activeSkillName = skillName;
}

async function restorePreviousRoute(
	pi: ExtensionAPI,
	ctx: ExtensionContext,
	state: RoutingState,
): Promise<void> {
	const route = state.activeRoute;
	state.activeRoute = undefined;
	state.activeSkillName = undefined;
	if (!route) return;

	if (route.changedModel && route.previousModel) {
		try {
			const success = await pi.setModel(route.previousModel);
			if (!success) {
				warn(
					ctx,
					`Failed to restore previous model "${route.previousModel.provider}/${route.previousModel.id}".`,
				);
			}
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			warn(
				ctx,
				`Failed to restore previous model "${route.previousModel.provider}/${route.previousModel.id}": ${message}`,
			);
		}
	}

	if (route.changedModel || route.changedThinkingLevel) {
		pi.setThinkingLevel(route.previousThinkingLevel);
	}
}

function pathKeys(inputPath: string, cwd: string): string[] {
	let value = inputPath.trim();
	if (value.startsWith("~/")) {
		value = join(homedir(), value.slice(2));
	} else if (value === "~") {
		value = homedir();
	} else if (value.startsWith("file://")) {
		try {
			value = fileURLToPath(value);
		} catch {
			// Fall back to treating the value as a normal path.
		}
	}

	const absolutePath = resolve(cwd, value);
	const keys = new Set([absolutePath]);
	try {
		keys.add(realpathSync(absolutePath));
	} catch {
		// The path may not exist yet; the resolved path is enough.
	}
	return [...keys];
}

function registerSkills(skills: readonly SkillLike[], cwd: string, state: RoutingState): void {
	state.skillsByPath.clear();
	for (const skill of skills) {
		for (const key of pathKeys(skill.filePath, cwd)) {
			state.skillsByPath.set(key, skill.name);
		}
	}
}

function skillNameForReadPath(
	inputPath: string,
	cwd: string,
	state: RoutingState,
): string | undefined {
	const keys = pathKeys(inputPath, cwd);
	for (const key of keys) {
		const name = state.skillsByPath.get(key);
		if (name) return name;
	}

	const absolutePath = resolve(cwd, keys[0] ?? inputPath);
	if (basename(absolutePath) !== "SKILL.md") return undefined;

	try {
		const content = readFileSync(absolutePath, "utf8");
		const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
		const nameLine = frontmatter?.[1].match(/^name:\s*(.+?)\s*$/m);
		if (nameLine) {
			const name = nameLine[1].trim().replace(/^['"]|['"]$/g, "");
			if (name) return name;
		}
	} catch {
		// Fall back to the skill directory name.
	}

	return basename(dirname(absolutePath));
}

export default function skillModelsExtension(pi: ExtensionAPI) {
	const state: RoutingState = {
		activeRoute: undefined,
		activeSkillName: undefined,
		skillsByPath: new Map(),
	};

	pi.on("session_start", async () => {
		state.activeRoute = undefined;
		state.activeSkillName = undefined;
		state.skillsByPath.clear();
	});

	pi.on("session_shutdown", async () => {
		state.activeRoute = undefined;
		state.activeSkillName = undefined;
	});

	pi.on("input", async (event, ctx) => {
		if (event.streamingBehavior !== undefined) return;
		const match = event.text.match(/^\/skill:([^\s]+)(?:\s|$)/);
		if (!match) return;
		await applySkillRoute(match[1], pi, ctx, state);
	});

	pi.on("before_agent_start", async (event, ctx) => {
		registerSkills(event.systemPromptOptions.skills ?? [], ctx.cwd, state);

		if (event.messageType !== "user") return;
		const match = event.prompt.match(/^<skill name="([^"]+)"/);
		if (!match) return;
		await applySkillRoute(match[1], pi, ctx, state);
	});

	pi.on("tool_call", async (event, ctx) => {
		if (event.toolName !== "read") return;
		const input = event.input as { path?: unknown };
		if (typeof input?.path !== "string") return;

		const skillName = skillNameForReadPath(input.path, ctx.cwd, state);
		if (!skillName) return;
		await applySkillRoute(skillName, pi, ctx, state);
	});

	pi.on("agent_settled", async (_event, ctx) => {
		await restorePreviousRoute(pi, ctx, state);
	});
}
