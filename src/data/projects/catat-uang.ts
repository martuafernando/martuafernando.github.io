import type { Project } from "~/domain/project";

export const catatUang: Project = {
	slug: "catat-uang",
	title: "Catat Uang",
	detailTitle: "Catat Uang",
	eyebrow: { en: "Personal · 2026", id: "Proyek pribadi · 2026" },
	year: "2026",
	summary: {
		en: "A money tracker for Android that works offline. It reads your bank's PDF statements on the phone, keeps the data encrypted, and doesn't ask for internet access.",
		id: "Aplikasi pencatat keuangan Android yang bisa dipakai tanpa internet. Mutasi bank berbentuk PDF dibaca langsung di ponsel, datanya dienkripsi, dan aplikasi tidak meminta akses internet.",
	},
	cardSummary: {
		en: "An offline money tracker that can read your bank statements.",
		id: "Pencatat keuangan offline yang bisa membaca mutasi bank.",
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
					"Typing in every transaction gets old fast, and many people stop after a week. Banks and e-wallets already have that data in their statements, but I wouldn't upload those to someone else's server.",
				],
				id: [
					"Mencatat transaksi satu per satu cepat membosankan, dan banyak orang berhenti setelah seminggu. Padahal datanya sudah ada di mutasi bank dan e-wallet. Hanya saja, saya tidak mau mengunggah mutasi ke server orang lain.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"Imports PDF statements from several Indonesian banks and e-wallets, including password-protected ones.",
					"You check the results before saving. Possible duplicates are flagged and categories are filled in from keywords.",
					"The database is encrypted with SQLCipher, and the released app has no internet permission.",
					"Monthly budgets, recurring transactions, statistics and search.",
				],
				id: [
					"Impor mutasi PDF dari beberapa bank dan e-wallet Indonesia, termasuk file yang dikunci password.",
					"Hasilnya bisa dicek sebelum disimpan. Transaksi yang mungkin ganda ditandai, dan kategori terisi dari kata kunci.",
					"Database dienkripsi dengan SQLCipher, dan versi rilisnya tidak punya izin internet.",
					"Ada juga anggaran bulanan, transaksi berulang, statistik, dan pencarian.",
				],
			},
		},
		{
			segLabel: { en: "Outcome", id: "Hasil" },
			heading: {
				en: "Your data stays with you",
				id: "Data tetap di tangan Anda",
			},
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
					"The app can't connect to the internet, and Android itself enforces that. You don't have to take my word for it.",
				],
				id: [
					"Aplikasi ini tidak bisa terhubung ke internet, dan Android sendiri yang membatasinya. Jadi Anda tidak perlu sekadar percaya pada saya.",
				],
			},
		},
	],
};
