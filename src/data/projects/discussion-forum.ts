import type { Project } from "~/domain/project";

export const discussionForum: Project = {
	slug: "discussion-forum",
	title: "Discussion Forum",
	detailTitle: "Discussion Forum",
	eyebrow: {
		en: "Dicoding course project · 2024",
		id: "Proyek kelas Dicoding · 2024",
	},
	year: "2024",
	summary: {
		en: "A forum web app where people post threads, comment, vote and see a leaderboard.",
		id: "Aplikasi forum web untuk membuat thread, berkomentar, memberi vote, dan melihat leaderboard.",
	},
	cardSummary: {
		en: "A React forum with voting and a leaderboard.",
		id: "Forum React dengan vote dan leaderboard.",
	},
	tags: ["React", "Redux", "Cypress"],
	cover: {
		src: "/images/projects/discussion-forum/cover.webp",
		alt: {
			en: "Thread list with categories and leaderboard, showing sample data",
			id: "Daftar thread dengan kategori dan leaderboard, berisi data contoh",
		},
		width: 1600,
		height: 1000,
	},
	role: {
		en: "Developer",
		id: "Developer",
	},
	engagement: {
		en: "Solo course submission",
		id: "Tugas kelas mandiri",
	},
	stack: ["React", "Redux Toolkit", "Vite", "Vitest", "Cypress"],
	delivered: {
		en: [
			"Threads, comments and votes",
			"Leaderboard",
			"Unit and end-to-end tests",
			"CI checks on pull requests",
		],
		id: [
			"Thread, komentar, dan vote",
			"Leaderboard",
			"Unit test dan end-to-end test",
			"Pengecekan CI di pull request",
		],
	},
	links: {
		source: "https://github.com/martuafernando/discussion-forum-web-app",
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
					"A Dicoding course assignment about building a React app with automated tests and CI.",
				],
				id: [
					"Tugas kelas Dicoding: membuat aplikasi React dengan pengujian otomatis dan CI.",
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
					"Login and registration.",
					"Thread list with category filter, detail page and comments.",
					"State managed with Redux, tested with Vitest and Cypress.",
				],
				id: [
					"Login dan registrasi.",
					"Daftar thread dengan filter kategori, halaman detail, dan komentar.",
					"State dikelola dengan Redux, diuji dengan Vitest dan Cypress.",
				],
			},
		},
	],
};
