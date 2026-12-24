import type { Project } from "~/domain/project";

export const araWebsites: Project = {
	slug: "ara-its",
	title: "ARA ITS Event Websites",
	detailTitle: "ARA ITS Event Websites",
	eyebrow: {
		en: "Team project · 2022–2023",
		id: "Proyek tim · 2022–2023",
	},
	year: "2022–2023",
	summary: {
		en: "Websites for A Renewal Agent (ARA), the yearly IT competition run by the Information Technology student association at ITS.",
		id: "Website untuk A Renewal Agent (ARA), lomba IT tahunan dari Himpunan Mahasiswa Teknologi Informasi ITS.",
	},
	cardSummary: {
		en: "Two editions of a university IT competition website.",
		id: "Website lomba IT kampus untuk dua edisi.",
	},
	tags: ["CodeIgniter 4", "PHP", "Frontend"],
	cover: {
		src: "/images/projects/ara-its/cover.webp",
		alt: {
			en: "ARA 4.0 landing page",
			id: "Halaman utama ARA 4.0",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/ara-its/ara-2022.webp",
			alt: {
				en: "ARA 2022 landing page",
				id: "Halaman utama ARA 2022",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/ara-its/olympiad.webp",
			alt: {
				en: "ARA 4.0 olympiad page",
				id: "Halaman olimpiade ARA 4.0",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/ara-its/ctf.webp",
			alt: {
				en: "ARA 4.0 Capture the Flag page",
				id: "Halaman Capture the Flag ARA 4.0",
			},
			width: 1600,
			height: 1000,
		},
	],
	role: {
		en: "Web Developer",
		id: "Web Developer",
	},
	engagement: {
		en: "Team project",
		id: "Proyek tim",
	},
	stack: ["PHP", "CodeIgniter 4", "Tailwind CSS", "Bootstrap"],
	delivered: {
		en: [
			"Landing pages for two editions",
			"Competition pages",
			"Responsive navigation",
			"Sponsor and media partner sections",
		],
		id: [
			"Halaman utama untuk dua edisi",
			"Halaman tiap lomba",
			"Navigasi responsif",
			"Bagian sponsor dan media partner",
		],
	},
	links: {
		source: "https://github.com/IhsanulAfkar/website-ara-4.0",
	},
	caseStudy: [
		{
			segLabel: {
				en: "Context",
				id: "Konteks",
			},
			heading: {
				en: "Why it was built",
				id: "Latar belakang",
			},
			paragraphs: {
				en: [
					"Each edition needed a site to explain the competitions and take registrations.",
				],
				id: [
					"Tiap edisi butuh website untuk menjelaskan lomba dan menerima pendaftaran.",
				],
			},
		},
		{
			segLabel: {
				en: "The build",
				id: "Proses pembuatan",
			},
			heading: {
				en: "What was built",
				id: "Yang dibangun",
			},
			checks: {
				en: [
					"Home and event pages for ARA 2022, with scroll animations.",
					"Navigation, footer, home and olympiad pages for ARA 4.0.",
				],
				id: [
					"Halaman utama dan halaman acara ARA 2022, dengan animasi saat scroll.",
					"Navigasi, footer, halaman utama, dan halaman olimpiade ARA 4.0.",
				],
			},
		},
	],
};
