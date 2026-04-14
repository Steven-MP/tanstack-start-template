import { RiSunLine, RiMoonLine } from "@remixicon/react";
import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "auto";

function getStoredMode(): ThemeMode {
	if (typeof window === "undefined") return "auto";
	const stored = window.localStorage.getItem("theme");
	if (stored === "light" || stored === "dark" || stored === "auto") return stored;
	return "auto";
}

function resolveMode(mode: ThemeMode): "light" | "dark" {
	if (mode !== "auto") return mode;
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

function applyTheme(mode: ThemeMode) {
	const resolved = resolveMode(mode);
	const root = document.documentElement;
	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	root.style.colorScheme = resolved;
	if (mode === "auto") {
		root.removeAttribute("data-theme");
	} else {
		root.setAttribute("data-theme", mode);
	}
}

export default function ThemeToggle() {
	const [mode, setMode] = useState<ThemeMode>("auto");
	// Track the effective resolved theme for the icon — starts as "light" to
	// avoid a server/client hydration mismatch; updated synchronously on mount.
	const [effective, setEffective] = useState<"light" | "dark">("light");

	useEffect(() => {
		const initial = getStoredMode();
		setMode(initial);
		applyTheme(initial);
		setEffective(resolveMode(initial));
	}, []);

	// Keep the icon in sync when the OS preference changes while in auto mode.
	useEffect(() => {
		if (mode !== "auto") return;
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => {
			applyTheme("auto");
			setEffective(resolveMode("auto"));
		};
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, [mode]);

	function toggle() {
		// Cycle: auto → light → dark → auto
		const next: ThemeMode =
			mode === "auto" ? "light" : mode === "light" ? "dark" : "auto";
		setMode(next);
		applyTheme(next);
		setEffective(resolveMode(next));
		window.localStorage.setItem("theme", next);
	}

	const modeLabel =
		mode === "auto" ? `system (${effective})` : mode;
	const label = `Theme: ${modeLabel}. Click to cycle.`;

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={label}
			title={label}
			className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--sea-ink)] shadow-[0_8px_22px_rgba(30,90,72,0.08)] transition hover:-translate-y-0.5 hover:bg-[var(--link-bg-hover)]"
		>
			{effective === "dark" ? (
				<RiMoonLine size={18} />
			) : (
				<RiSunLine size={18} />
			)}
		</button>
	);
}
