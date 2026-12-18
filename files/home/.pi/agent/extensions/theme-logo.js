/**
 * Renders the startup Pi logo with colors defined by the active theme.
 *
 * A theme can set the following vars to override the logo's brand colors:
 *   "logo_top"   - top bar of the logo
 *   "logo_left"  - left stem of the logo
 *   "logo_right" - right leg of the logo
 *
 * Themes without these vars keep the standard Pi brand colors.
 */

import fs from "node:fs";
import {
	getAgentDir,
	keyHint,
	keyText,
	rawKeyHint,
	SettingsManager,
	VERSION,
} from "@earendil-works/pi-coding-agent";
import { isAppleTerminalSession, parseColor, Text } from "@earendil-works/pi-tui";

const BRAND_COLORS = {
	top: parseColor("#e48a7a"),
	left: parseColor("#4f8eb3"),
	right: parseColor("#eab65d"),
};

const LOGO_VARS = {
	top: "logo_top",
	left: "logo_left",
	right: "logo_right",
};

function resolveThemeLogoColors(theme) {
	const colors = { ...BRAND_COLORS };
	if (!theme.sourcePath) return colors;

	try {
		const themeJson = JSON.parse(fs.readFileSync(theme.sourcePath, "utf8"));
		const vars = themeJson.vars ?? {};

		const resolve = (value, seen = new Set()) => {
			if (typeof value === "number") return parseColor(value);
			if (typeof value !== "string" || value === "") return undefined;
			if (value.startsWith("#") || /^ok(lch|hsl)\(/i.test(value)) {
				return parseColor(value);
			}
			if (seen.has(value) || !(value in vars)) return undefined;
			seen.add(value);
			return resolve(vars[value], seen);
		};

		for (const [part, varName] of Object.entries(LOGO_VARS)) {
			if (!(varName in vars)) continue;
			const color = resolve(vars[varName]);
			if (color) colors[part] = color;
		}
	} catch {
		// Keep the default brand colors if the theme file cannot be read or parsed.
	}

	return colors;
}

function logoLines(theme, colors) {
	const stylize = (glyph, fg, bg) =>
		theme.style(glyph, bg ? { fg, bg } : { fg });

	return [
		`${stylize("▀", colors.top, colors.left)}${stylize("▀", colors.top)}${stylize("█", colors.top)} `,
		`${stylize("█", colors.left)}${stylize("▀", colors.left)} ${stylize("█", colors.right)}`,
	];
}

function wordmark(theme, colors) {
	return `${theme.style("P", { fg: colors.top })}${theme.style("i", { fg: colors.right })}`;
}

function expandedInstructions() {
	const hint = (keybinding, description) => keyHint(keybinding, description);
	return [
		hint("app.interrupt", "to interrupt"),
		hint("app.clear", "to clear"),
		rawKeyHint(`${keyText("app.clear")} twice`, "to exit"),
		hint("app.exit", "to exit (empty)"),
		hint("app.suspend", "to suspend"),
		keyHint("tui.editor.deleteToLineEnd", "to delete to end"),
		hint("app.thinking.cycle", "to cycle thinking level"),
		rawKeyHint(
			`${keyText("app.model.cycleForward")}/${keyText("app.model.cycleBackward")}`,
			"to cycle models",
		),
		hint("app.model.select", "to select model"),
		hint("app.tools.expand", "to expand tools"),
		hint("app.thinking.toggle", "to expand thinking"),
		hint("app.editor.external", "for external editor"),
		rawKeyHint("/", "for commands"),
		rawKeyHint("!", "to run bash"),
		rawKeyHint("!!", "to run bash (no context)"),
		hint("app.message.followUp", "to queue follow-up"),
		hint("app.message.dequeue", "to edit all queued messages"),
		hint("app.clipboard.pasteImage", "to paste files on macOS, images, or text"),
		rawKeyHint("drop files", "to attach"),
	].join("\n");
}

class ThemedLogoHeader extends Text {
	constructor(theme) {
		super("", 1, 0);
		this.theme = theme;
		this.expanded = false;
		this.stale = true;
		this.colors = undefined;
	}

	setExpanded(expanded) {
		if (this.expanded === expanded) return;
		this.expanded = expanded;
		this.invalidate();
	}

	invalidate() {
		super.invalidate();
		this.stale = true;
		this.colors = undefined;
	}

	render(width) {
		if (this.stale) {
			this.stale = false;
			this.setText(this.build());
		}
		return super.render(width);
	}

	build() {
		const theme = this.theme;
		if (!this.colors) this.colors = resolveThemeLogoColors(theme);

		const withLogo = (hints) => {
			const version = theme.fg("dim", `v${VERSION}`);
			if (isAppleTerminalSession()) {
				return `${wordmark(theme, this.colors)} ${version}\n${hints}`;
			}
			const [top, bottom] = logoLines(theme, this.colors);
			return `${top} ${version}\n${bottom} ${hints}`;
		};

		const separator = theme.fg("muted", " · ");
		const compact = [
			keyHint("app.interrupt", "interrupt"),
			rawKeyHint(`${keyText("app.clear")}/${keyText("app.exit")}`, "clear/exit"),
			rawKeyHint("/", "commands"),
			rawKeyHint("!", "bash"),
			keyHint("app.tools.expand", "more"),
		].join(separator);
		const compactOnboarding = theme.fg(
			"dim",
			`Press ${keyText("app.tools.expand")} to show full startup help.`,
		);
		const onboarding = theme.fg(
			"dim",
			"Pi can explain its own features and look up its docs. Ask it how to use or extend Pi.",
		);

		if (this.expanded) {
			return `${withLogo(expandedInstructions())}\n\n${onboarding}`;
		}
		return `${withLogo(compact)}\n${compactOnboarding}\n\n${onboarding}`;
	}
}

export default function (pi) {
	pi.on("session_start", async (_event, ctx) => {
		if (ctx.mode !== "tui") return;
		const settings = SettingsManager.create(ctx.cwd, getAgentDir());
		if (settings.getQuietStartup() === true) {
			ctx.ui.setHeader(undefined);
			return;
		}
		ctx.ui.setHeader((_tui, theme) => new ThemedLogoHeader(theme));
	});
}
