import type { Project } from "~/domain/project";

export const pocketByWondr: Project = {
	slug: "pocket-by-wondr",
	title: "Pocket by wondr",
	detailTitle: "Pocket by wondr",
	eyebrow: {
		en: "ODP final project · 2025",
		id: "Proyek akhir ODP · 2025",
	},
	year: "2025",
	summary: {
		en: "A web dashboard for business pockets: balances, income and spending, transaction history and members in one place.",
		id: "Dashboard web untuk pocket bisnis: saldo, pemasukan dan pengeluaran, riwayat transaksi, dan anggota dalam satu tempat.",
	},
	cardSummary: {
		en: "A money dashboard for shared business pockets.",
		id: "Dashboard keuangan untuk pocket bisnis bersama.",
	},
	tags: ["Next.js", "TypeScript", "Material UI"],
	cover: {
		src: "/images/projects/pocket-by-wondr/cover.webp",
		alt: {
			en: "Pocket dashboard with balance, income and spending chart, and recent transactions",
			id: "Dashboard pocket berisi saldo, grafik pemasukan dan pengeluaran, serta transaksi terakhir",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/pocket-by-wondr/all-pockets.webp",
			alt: {
				en: "Overview of all pockets with a combined chart",
				id: "Ringkasan semua pocket dengan grafik gabungan",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/pocket-by-wondr/transactions.webp",
			alt: {
				en: "Transaction recap with totals and a filterable table",
				id: "Rekap transaksi dengan total dan tabel yang bisa difilter",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/pocket-by-wondr/members.webp",
			alt: {
				en: "Member management with owner, admin and member roles",
				id: "Pengaturan anggota dengan peran owner, admin, dan member",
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
		en: "Team final exam project",
		id: "Tugas akhir tim",
	},
	stack: ["Next.js", "TypeScript", "Material UI", "Zustand", "Jest"],
	delivered: {
		en: [
			"Dashboard for one pocket and for all pockets",
			"Transaction history with filters",
			"Member and role management",
			"Layout for phones and desktops",
		],
		id: [
			"Dashboard per pocket dan semua pocket",
			"Riwayat transaksi dengan filter",
			"Pengaturan anggota dan peran",
			"Tampilan untuk ponsel dan desktop",
		],
	},
	links: {
		source: "https://github.com/ProjectReckoning/web-app",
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
					"This was our team's final exam project for the Officer Development Program (ODP). We built a mobile app, an API and this web dashboard so pocket owners can follow their business money.",
				],
				id: [
					"Ini proyek ujian akhir tim kami di Officer Development Program (ODP). Kami membuat aplikasi mobile, API, dan dashboard web ini agar pemilik pocket bisa memantau uang usahanya.",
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
					"Balance, income, spending and scheduled transfers per pocket.",
					"Monthly and yearly charts, plus a break-even view for business pockets.",
				],
				id: [
					"Saldo, pemasukan, pengeluaran, dan transfer terjadwal per pocket.",
					"Grafik bulanan dan tahunan, plus perhitungan balik modal untuk pocket bisnis.",
				],
			},
			paragraphs: {
				en: ["The screenshots use made-up sample data."],
				id: ["Screenshot memakai data contoh."],
			},
		},
	],
};
