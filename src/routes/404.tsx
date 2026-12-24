import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { ArrowRight } from "~/components/ui/icons";
import { profile } from "~/data/site";
import { t, ui, useLang } from "~/i18n";

/** Built to `404.html`, which GitHub Pages serves for any unknown URL. */
export default component$(() => {
	const lang = useLang();
	const l = lang.value;

	return (
		<section class="section wrap not-found">
			<span class="eyebrow">{t(ui.notFoundEyebrow, l)}</span>
			<h1>{t(ui.notFoundHeading, l)}</h1>
			<p>{t(ui.notFoundLede, l)}</p>
			<div class="hero-cta">
				<a class="btn btn-primary" href="/">
					{t(ui.backToHome, l)}
					<ArrowRight />
				</a>
				<a class="btn btn-ghost" href="/#work">
					{t(ui.viewWork, l)}
				</a>
			</div>
		</section>
	);
});

export const head: DocumentHead = {
	title: `Page not found — ${profile.name}`,
	meta: [{ name: "robots", content: "noindex" }],
};
