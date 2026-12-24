import { $, component$ } from "@builder.io/qwik";
import { MoonIcon, SunIcon } from "../ui/icons";
import { t, ui, useLang } from "~/i18n";

/**
 * Theme toggle — flips the `data-theme` attribute on <html> and persists the
 * choice. Initial theme is set pre-paint by the inline script in root.tsx.
 */
export const ThemeToggle = component$(() => {
	const lang = useLang();
	const toggle = $(() => {
		const el = document.documentElement;
		const next = el.dataset.theme === "dark" ? "light" : "dark";
		el.dataset.theme = next;
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute("content", next === "dark" ? "#0b0e14" : "#ffffff");
		try {
			localStorage.setItem("fs-theme", next);
		} catch {
			/* ignore storage failures */
		}
	});

	return (
		<button class="theme-toggle" type="button" onClick$={toggle}>
			<MoonIcon class="icon-moon" />
			<SunIcon class="icon-sun" />
			{/* CSS shows the label that matches the current theme. */}
			<span class="visually-hidden to-dark">
				{t(ui.toDarkTheme, lang.value)}
			</span>
			<span class="visually-hidden to-light">
				{t(ui.toLightTheme, lang.value)}
			</span>
		</button>
	);
});
