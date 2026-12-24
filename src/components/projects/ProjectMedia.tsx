import { component$ } from "@builder.io/qwik";
import type { Project } from "~/domain/project";
import { t, useLang } from "~/i18n";

interface ProjectMediaProps {
	project: Project;
	/** Set for the above-the-fold cover; everything else loads lazily. */
	eager?: boolean;
}

/** A project's cover image (card thumbnail + detail cover). */
export const ProjectMedia = component$<ProjectMediaProps>(
	({ project, eager }) => {
		const lang = useLang();
		return (
			<img
				src={project.cover.src}
				alt={t(project.cover.alt, lang.value)}
				width={project.cover.width}
				height={project.cover.height}
				loading={eager ? "eager" : "lazy"}
				{...(eager ? { fetchpriority: "high" } : {})}
				decoding="async"
			/>
		);
	},
);
