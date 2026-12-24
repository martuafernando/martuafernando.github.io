import { createContextId, type Signal, useContext } from "@builder.io/qwik";

/** Supported interface languages. */
export type Lang = "en" | "id";

/** A value that has an English and an Indonesian variant. */
export type Localized<T = string> = { en: T; id: T };

/** Pick the active-language variant of a localized value. */
export const t = <T>(value: Localized<T>, lang: Lang): T => value[lang];

/**
 * Reactive language signal, provided once in the root layout and consumed by
 * components via {@link useLang}. Toggling it re-renders every subscriber, so
 * the whole UI switches language without a reload.
 */
export const LangContext = createContextId<Signal<Lang>>("app.lang");

export const useLang = (): Signal<Lang> => useContext(LangContext);

/**
 * Static interface copy that isn't part of the content data layer — button
 * labels, section eyebrows, and other chrome. Content (projects, experience,
 * profile) carries its own localized fields.
 */
export const ui = {
	// Header / nav
	skipToContent: { en: "Skip to content", id: "Langsung ke konten" },
	home: { en: "home", id: "beranda" },
	primaryNav: { en: "Primary", id: "Utama" },
	openMenu: { en: "Open menu", id: "Buka menu" },
	closeMenu: { en: "Close menu", id: "Tutup menu" },
	toDarkTheme: { en: "Switch to dark theme", id: "Ganti ke tema gelap" },
	toLightTheme: { en: "Switch to light theme", id: "Ganti ke tema terang" },
	opensInNewTab: { en: "(opens in a new tab)", id: "(terbuka di tab baru)" },
	getInTouch: { en: "Get in touch", id: "Hubungi saya" },
	// Hero
	viewWork: { en: "View Work", id: "Lihat Proyek" },
	workedWith: { en: "Experience at", id: "Pengalaman di" },
	now: { en: "Now", id: "Sekarang" },
	orGetInTouch: { en: "Or get in touch", id: "Atau hubungi saya" },
	// Work
	selectedWork: { en: "Selected Work", id: "Proyek Pilihan" },
	workHeading: {
		en: "Things I've built.",
		id: "Beberapa yang pernah saya buat.",
	},
	workLede: {
		en: "Each one comes with a short write-up.",
		id: "Setiap proyek punya cerita singkatnya.",
	},
	moreOnGithub: { en: "More on GitHub", id: "Lainnya ada di GitHub" },
	moreOnGithubSub: {
		en: "Smaller projects and experiments",
		id: "Proyek kecil dan eksperimen",
	},
	// About
	about: { en: "About", id: "Tentang" },
	// Experience
	experience: { en: "Experience", id: "Pengalaman" },
	experienceHeadingHtml: {
		en: "Where I've<br />worked.",
		id: "Tempat saya<br />berkarya.",
	},
	experienceLede: {
		en: "Engineering, plus some teaching and design.",
		id: "Engineering, juga sedikit mengajar dan desain.",
	},
	showDetails: { en: "Show details", id: "Lihat detail" },
	hideDetails: { en: "Hide details", id: "Sembunyikan detail" },
	// Project detail
	backToWork: { en: "Back to all work", id: "Kembali ke semua proyek" },
	year: { en: "Year", id: "Tahun" },
	role: { en: "Role", id: "Peran" },
	engagement: { en: "Engagement", id: "Status kerja" },
	techStack: { en: "Tech stack", id: "Teknologi yang dipakai" },
	delivered: { en: "Delivered", id: "Yang dikerjakan" },
	liveDemo: { en: "Live demo", id: "Coba demo" },
	source: { en: "Source", id: "Source code" },
	gallery: { en: "Gallery", id: "Galeri" },
	projectNav: { en: "Project navigation", id: "Navigasi proyek" },
	previous: { en: "Previous", id: "Sebelumnya" },
	next: { en: "Next", id: "Berikutnya" },
	// Not found
	notFoundEyebrow: { en: "Error 404", id: "Galat 404" },
	notFoundHeading: { en: "Page not found", id: "Halaman tidak ditemukan" },
	notFoundLede: {
		en: "The link may be broken, or the page has moved.",
		id: "Tautannya mungkin rusak, atau halaman sudah dipindahkan.",
	},
	// Legal / privacy policy
	backToHome: { en: "Back to home", id: "Kembali ke beranda" },
	policyEffective: { en: "Effective", id: "Berlaku sejak" },
	policyAtAGlance: { en: "At a glance", id: "Sekilas" },
	policyContactHeading: {
		en: "Questions about this policy?",
		id: "Ada pertanyaan tentang kebijakan ini?",
	},
	policyContactLede: {
		en: "Email me and I'll reply myself.",
		id: "Kirim email, nanti saya sendiri yang membalas.",
	},
	// Footer
	contact: { en: "Contact", id: "Kontak" },
	footerHeading: {
		en: "Want to work together?",
		id: "Mau berkolaborasi?",
	},
	footerLede: {
		en: "I'm happy to help with volunteer software projects. Just send me an email.",
		id: "Saya senang membantu proyek software sukarela. Kirim saja email.",
	},
	copyEmail: { en: "Copy email address", id: "Salin alamat email" },
	copied: { en: "Copied", id: "Tersalin" },
	elsewhere: { en: "Elsewhere", id: "Tautan lain" },
	footerNote: {
		en: "Made in Indonesia",
		id: "Dibuat di Indonesia",
	},
} satisfies Record<string, Localized>;
