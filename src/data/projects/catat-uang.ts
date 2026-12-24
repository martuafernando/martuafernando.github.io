import type { Project } from "~/domain/project";

export const catatUang: Project = {
	slug: "catat-uang",
	title: "Catat Uang",
	detailTitle: "Catat Uang",
	eyebrow: { en: "Personal · 2026", id: "Proyek pribadi · 2026" },
	year: "2026",
	summary: {
		en: "An offline Android money tracker built with Flutter. It imports bank PDF statements on the device, encrypts its database with SQLCipher, and never asks for internet access.",
		id: "Aplikasi pencatat keuangan Android yang bekerja offline, dibangun dengan Flutter. Mutasi bank dalam PDF diimpor langsung di perangkat, basis datanya dienkripsi dengan SQLCipher, dan aplikasi tidak pernah meminta akses internet.",
	},
	cardSummary: {
		en: "Offline money tracker with on-device PDF import and an encrypted database.",
		id: "Pencatat keuangan offline dengan impor PDF di perangkat dan basis data terenkripsi.",
	},
	tags: ["Flutter", "Dart", "SQLCipher"],
	cover: {
		src: "/images/projects/catat-uang/cover.webp",
		alt: {
			en: "Three Catat Uang screens: home balance, PDF import review, and statistics",
			id: "Tiga layar Catat Uang: saldo di beranda, tinjauan impor PDF, dan statistik",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/catat-uang/import-review.webp",
			alt: {
				en: "Import review screen listing transactions read from a PDF statement",
				id: "Layar tinjauan impor berisi transaksi yang dibaca dari mutasi PDF",
			},
			width: 540,
			height: 1080,
		},
		{
			src: "/images/projects/catat-uang/records.webp",
			alt: {
				en: "Records screen listing transactions",
				id: "Layar riwayat berisi daftar transaksi",
			},
			width: 540,
			height: 1080,
		},
		{
			src: "/images/projects/catat-uang/budgets.webp",
			alt: {
				en: "Budgets screen showing monthly limits and spending",
				id: "Layar anggaran berisi batas bulanan dan pengeluaran",
			},
			width: 540,
			height: 1080,
		},
		{
			src: "/images/projects/catat-uang/statistics.webp",
			alt: {
				en: "Statistics screen with cash flow and category charts",
				id: "Layar statistik berisi grafik arus kas dan kategori",
			},
			width: 540,
			height: 1080,
		},
	],
	role: { en: "Designer & Developer", id: "Desainer & Pengembang" },
	engagement: { en: "Solo project", id: "Proyek mandiri" },
	stack: ["Flutter", "Dart", "Drift", "Riverpod", "SQLCipher"],
	delivered: {
		en: [
			"On-device PDF statement import",
			"Encrypted local database",
			"Budgets, recurring entries and statistics",
			"English and Indonesian interface",
		],
		id: [
			"Impor mutasi PDF di perangkat",
			"Basis data lokal terenkripsi",
			"Anggaran, transaksi berulang, dan statistik",
			"Antarmuka bahasa Inggris dan Indonesia",
		],
	},
	links: {},
	caseStudy: [
		{
			segLabel: { en: "The problem", id: "Masalah" },
			heading: { en: "Why it needed building", id: "Latar belakang" },
			paragraphs: {
				en: [
					"Typing every transaction by hand is why most expense tracking stops after a week. The data already exists in bank and e-wallet statements, but those are not something to upload to a stranger's server.",
				],
				id: [
					"Mengetik setiap transaksi secara manual membuat pencatatan keuangan sering berhenti setelah seminggu. Datanya sebenarnya sudah ada di mutasi bank dan dompet digital, tetapi mutasi tidak layak diunggah ke server pihak lain.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"PDF statement import for supported Indonesian banks and wallets, including password-protected files.",
					"A review step that flags possible duplicates and picks categories from keywords.",
					"A SQLCipher-encrypted database, with no internet permission in the release build.",
					"Monthly budgets, recurring transactions, statistics, and search.",
				],
				id: [
					"Impor mutasi PDF dari bank dan dompet digital Indonesia yang didukung, termasuk berkas berkata sandi.",
					"Tahap tinjauan yang menandai kemungkinan duplikat dan memilih kategori berdasarkan kata kunci.",
					"Basis data terenkripsi SQLCipher, tanpa izin akses internet pada versi rilis.",
					"Anggaran bulanan, transaksi berulang, statistik, dan pencarian.",
				],
			},
		},
		{
			segLabel: { en: "Outcome", id: "Hasil" },
			heading: { en: "Privacy by construction", id: "Privasi sejak rancangan" },
			impact: [
				{
					value: "0",
					label: { en: "internet permissions", id: "izin akses internet" },
				},
				{
					value: "5",
					label: {
						en: "banks and wallets supported",
						id: "bank dan dompet digital didukung",
					},
				},
				{ value: "2", label: { en: "languages", id: "bahasa" } },
			],
			paragraphs: {
				en: [
					"Because the app cannot open a network connection, privacy does not depend on trusting a policy: the operating system enforces it.",
				],
				id: [
					"Karena aplikasi tidak dapat membuka koneksi jaringan, privasi tidak bergantung pada kepercayaan terhadap sebuah kebijakan: sistem operasi yang menegakkannya.",
				],
			},
		},
	],
};
