import type { Project } from "~/domain/project";

export const speakSure: Project = {
	slug: "speaksure",
	title: "SpeakSure",
	detailTitle: "SpeakSure",
	eyebrow: {
		en: "Capstone team project · 2023",
		id: "Proyek capstone tim · 2023",
	},
	year: "2023",
	summary: {
		en: "A discussion app with voice posts and toxic-content detection. The backend runs on Google Cloud.",
		id: "Aplikasi diskusi dengan unggahan suara dan deteksi konten toksik. Backend-nya berjalan di Google Cloud.",
	},
	cardSummary: {
		en: "The cloud backend for a safer discussion app.",
		id: "Backend cloud untuk aplikasi diskusi yang lebih aman.",
	},
	tags: ["NestJS", "Google Cloud", "TypeORM"],
	cover: {
		src: "/images/projects/speaksure/cover.webp",
		alt: {
			en: "Google Cloud architecture of the SpeakSure backend",
			id: "Arsitektur Google Cloud untuk backend SpeakSure",
		},
		width: 1191,
		height: 721,
	},
	role: {
		en: "Backend Developer",
		id: "Backend Developer",
	},
	engagement: {
		en: "Team project",
		id: "Proyek tim",
	},
	stack: [
		"NestJS",
		"TypeScript",
		"TypeORM",
		"Cloud Run",
		"Cloud SQL",
		"Cloud Storage",
		"Cloud Build",
	],
	delivered: {
		en: [
			"REST API for accounts, threads and comments",
			"Audio upload to Cloud Storage",
			"Likes, topics and user badges",
			"Automatic deployment to Cloud Run",
		],
		id: [
			"REST API untuk akun, thread, dan komentar",
			"Unggah audio ke Cloud Storage",
			"Like, topik, dan badge pengguna",
			"Deploy otomatis ke Cloud Run",
		],
	},
	links: {
		source: "https://github.com/C23-PS376/backend",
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
					"Our capstone team made a mobile app, a toxicity classifier and the backend that connects them.",
				],
				id: [
					"Tim capstone kami membuat aplikasi mobile, model pendeteksi toksisitas, dan backend yang menghubungkannya.",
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
					"Endpoints for authentication, threads, comments, likes, topics and badges.",
					"Audio files stored in Cloud Storage, data in Cloud SQL.",
					"Cloud Build builds the container and deploys it on each push.",
				],
				id: [
					"Endpoint untuk autentikasi, thread, komentar, like, topik, dan badge.",
					"File audio disimpan di Cloud Storage, data di Cloud SQL.",
					"Cloud Build membuat container dan men-deploy-nya setiap ada push.",
				],
			},
		},
	],
};
