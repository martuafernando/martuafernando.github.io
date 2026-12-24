import type { Project } from "~/domain/project";

export const contractReview: Project = {
	slug: "contract-review-ai",
	title: "AI Contract Review",
	detailTitle: "AI Contract Review",
	eyebrow: {
		en: "Hackathon finalist · 2026",
		id: "Finalis hackathon · 2026",
	},
	year: "2026",
	summary: {
		en: "A web app for reviewing contracts with AI agents. Each finding points to the exact sentence in the document. It is built on top of the open source OpenContracts platform.",
		id: "Aplikasi web untuk mereview kontrak dengan bantuan agen AI. Setiap temuan menunjuk ke kalimat persisnya di dokumen. Aplikasi ini dibangun di atas platform open source OpenContracts.",
	},
	cardSummary: {
		en: "AI-assisted contract review with quoted evidence.",
		id: "Review kontrak dibantu AI, lengkap dengan kutipan buktinya.",
	},
	tags: ["Django", "Python", "AI agents"],
	cover: {
		src: "/images/projects/contract-review-ai/cover.webp",
		alt: {
			en: "Review workspace with a sample contract on the left and findings on the right",
			id: "Ruang review dengan contoh kontrak di kiri dan daftar temuan di kanan",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/contract-review-ai/matters.webp",
			alt: {
				en: "List of review matters with sample clients",
				id: "Daftar pekerjaan review dengan contoh klien",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/contract-review-ai/matter.webp",
			alt: {
				en: "A matter with its document upload form and reviewed documents",
				id: "Satu pekerjaan review dengan form unggah dan daftar dokumennya",
			},
			width: 1600,
			height: 1000,
		},
	],
	role: {
		en: "Developer",
		id: "Developer",
	},
	engagement: {
		en: "Hackathon team project",
		id: "Proyek tim hackathon",
	},
	stack: ["Python", "Django", "PostgreSQL", "OpenContracts"],
	delivered: {
		en: [
			"Contract upload and parsing",
			"Findings with severity and quoted evidence",
			"PDF report export",
			"Audit trail",
		],
		id: [
			"Unggah dan parsing kontrak",
			"Temuan dengan tingkat risiko dan kutipan bukti",
			"Ekspor laporan PDF",
			"Jejak audit",
		],
	},
	links: {},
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
					"Reading contracts by hand is slow, and an AI answer is hard to trust if it cannot show where it came from.",
					"Our team submitted it to the Qwen Conference Indonesia 2026 x Lintasarta Hackathon and was selected as a finalist for the on-site round in Jakarta.",
				],
				id: [
					"Membaca kontrak satu per satu itu lambat, dan jawaban AI sulit dipercaya kalau tidak bisa menunjukkan sumbernya.",
					"Tim kami mendaftarkannya ke Qwen Conference Indonesia 2026 x Lintasarta Hackathon dan terpilih sebagai finalis untuk babak on-site di Jakarta.",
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
					"A review screen that highlights the quoted text next to each finding.",
					"Findings from agents are accepted only when the quote exists in the document.",
					"I built this layer on OpenContracts, an MIT licensed project by Open Source Legal.",
				],
				id: [
					"Layar review yang menyorot kutipan di samping tiap temuan.",
					"Temuan dari agen hanya diterima kalau kutipannya memang ada di dokumen.",
					"Lapisan ini saya bangun di atas OpenContracts, proyek berlisensi MIT dari Open Source Legal.",
				],
			},
			paragraphs: {
				en: ["The screenshots use a synthetic contract and sample findings."],
				id: ["Screenshot memakai kontrak sintetis dan temuan contoh."],
			},
		},
	],
};
