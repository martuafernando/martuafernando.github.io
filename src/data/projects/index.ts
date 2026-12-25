import type { AdjacentProjects, Project } from "~/domain/project";
import { aioits } from "./aioits-fuel-subsidy";
import { araWebsites } from "./ara-its";
import { bonapasogit } from "./bonapasogit-mengajar";
import { discussionForum } from "./discussion-forum";
import { pocketByWondr } from "./pocket-by-wondr";
import { speakSure } from "./speaksure";
import { buncisPertaminaKontinental } from "./buncis-pertamina-kontinental";
import { cariResto } from "./cari-resto";
import { catatUang } from "./catat-uang";
import { contractReview } from "./contract-review-ai";
import { kopiSeken } from "./kopi-seken";

/** One file per project. Order here is the order shown on the site. */
export const projects: Project[] = [
	catatUang,
	contractReview,
	buncisPertaminaKontinental,
	cariResto,
	pocketByWondr,
	kopiSeken,
	aioits,
	speakSure,
	araWebsites,
	bonapasogit,
	discussionForum,
];

export function getProjects(): Project[] {
	return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((p) => p.slug === slug);
}

/** Neighbours wrap around, so every case study links both ways. */
export function getAdjacentProjects(slug: string): AdjacentProjects {
	const index = projects.findIndex((p) => p.slug === slug);
	const count = projects.length;
	if (index < 0 || count < 2) return { prev: null, next: null };
	return {
		prev: projects[(index - 1 + count) % count],
		next: projects[(index + 1) % count],
	};
}
