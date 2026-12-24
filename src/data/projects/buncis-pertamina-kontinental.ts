import type { Project } from "~/domain/project";

export const buncisPertaminaKontinental: Project = {
	slug: "buncis-pertamina-kontinental",
	title: "BUNCIS for Pertamina",
	detailTitle: "BUNCIS",
	eyebrow: {
		en: "Student team project · 2023",
		id: "Proyek tim mahasiswa · 2023",
	},
	year: "2023",
	summary: {
		en: "BUNCIS 2.0 calculates bunker fuel for PT Pertamina Trans Kontinental's Surabaya port. Four students built it, and I handled the back end in Odoo.",
		id: "BUNCIS 2.0 menghitung bahan bakar bunker untuk PT Pertamina Trans Kontinental di Pelabuhan Surabaya. Kami mengerjakannya berempat, dan saya memegang back end di Odoo.",
	},
	cardSummary: {
		en: "Fuel calculations for a Pertamina subsidiary. A student team project where I did the back end.",
		id: "Hitungan bahan bakar untuk anak usaha Pertamina. Proyek tim mahasiswa, saya di bagian back end.",
	},
	tags: ["Python", "Odoo", "PostgreSQL", "REST API"],
	cover: {
		src: "/images/projects/buncis-pertamina-kontinental/cover.webp",
		alt: {
			en: "Illustration of a ship's fuel tank connected to a phone and a web dashboard",
			id: "Ilustrasi tangki bahan bakar kapal yang terhubung ke ponsel dan dasbor web",
		},
		width: 1600,
		height: 1000,
	},
	role: { en: "Back End Developer", id: "Pengembang Back End" },
	engagement: {
		en: "Student team of four · Aug–Nov 2023",
		id: "Tim empat mahasiswa · Agu–Nov 2023",
	},
	stack: ["Python", "Odoo", "PostgreSQL", "REST API", "QWeb"],
	delivered: {
		en: [
			"ROB calculation logic",
			"RESTful APIs for the Android app",
			"Bunker calculation web app",
			"VPS deployment",
		],
		id: [
			"Logika perhitungan ROB",
			"RESTful API untuk aplikasi Android",
			"Aplikasi web perhitungan bunker",
			"Deployment ke VPS",
		],
	},
	links: {},
	caseStudy: [
		{
			segLabel: { en: "The problem", id: "Masalah" },
			heading: { en: "Why it needed building", id: "Latar belakang" },
			paragraphs: {
				en: [
					"The Surabaya port needed to know how much bunker fuel remained on board (ROB) its light vessels. Working it out by hand took a while and mistakes crept in.",
				],
				id: [
					"Pelabuhan Surabaya perlu tahu sisa bahan bakar bunker di kapal (Remain-On-Board, ROB). Kalau dihitung manual, prosesnya lama dan gampang salah.",
				],
			},
		},
		{
			segLabel: { en: "My role", id: "Peran" },
			heading: { en: "What I did", id: "Bagian saya" },
			paragraphs: {
				en: [
					"I was the back-end developer on a team of four. I wrote the ROB calculation in Python on Odoo, built the APIs for the Android app my teammates made, and deployed the system.",
				],
				id: [
					"Di tim berisi empat orang, saya mengerjakan back end. Saya menulis perhitungan ROB dengan Python di Odoo, membuat API untuk aplikasi Android buatan teman setim, lalu men-deploy sistemnya.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"The automatic ROB calculation.",
					"REST APIs on Odoo for the Android app.",
					"A web app for the same calculations.",
					"Deployment of the back end and web app to a VPS.",
				],
				id: [
					"Perhitungan ROB otomatis.",
					"REST API di Odoo untuk aplikasi Android.",
					"Aplikasi web untuk perhitungan yang sama.",
					"Deployment back end dan aplikasi web ke VPS.",
				],
			},
		},
		{
			segLabel: { en: "Outcome", id: "Hasil" },
			heading: { en: "How it turned out", id: "Hasilnya" },
			impact: [
				{
					value: "2",
					label: {
						en: "platforms (web + Android)",
						id: "platform (web + Android)",
					},
				},
				{ value: "4", label: { en: "students", id: "mahasiswa" } },
				{ value: "~4 mo", label: { en: "to delivery", id: "hingga rilis" } },
			],
			paragraphs: {
				en: [
					"A calculation that took several minutes by hand now takes a moment, and the results matched the manual ones.",
				],
				id: [
					"Hitungan yang tadinya butuh beberapa menit sekarang selesai dalam sekejap, dan hasilnya sama dengan hitungan manual.",
				],
			},
		},
	],
};
