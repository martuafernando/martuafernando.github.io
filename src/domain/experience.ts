import type { Localized } from "~/i18n";

export interface SubRole {
	role: Localized;
	meta: Localized;
}

export interface TimelineNode {
	period: Localized;
	badge?: Localized;
	title: Localized;
	org: Localized;
	current?: boolean;
	subRoles?: SubRole[];
	points?: Localized<string[]>;
}
