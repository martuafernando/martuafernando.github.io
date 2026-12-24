import type { Project } from "~/domain/project";

export const buncisPertaminaKontinental: Project = {
	slug: "buncis-pertamina-kontinental",
	title: "BUNCIS — Pertamina Kontinental",
	detailTitle: "BUNCIS",
	eyebrow: {
		en: "Student team project · 2023",
		id: "Proyek tim mahasiswa · 2023",
	},
	year: "2023",
	summary: {
		en: "BUNCIS 2.0, a Bunker Calculation & Identification System built by a four-student team for PT Pertamina Trans Kontinental's Surabaya port. I worked on the Odoo back end.",
		id: "BUNCIS 2.0, Bunker Calculation & Identification System yang dibangun tim empat mahasiswa untuk PT Pertamina Trans Kontinental di Pelabuhan Surabaya. Saya mengerjakan back end di Odoo.",
	},
	cardSummary: {
		en: "Student team project: automated fuel calculations for a Pertamina subsidiary. I built the back end.",
		id: "Proyek tim mahasiswa: otomatisasi hitungan bahan bakar untuk anak usaha Pertamina. Saya membangun back end-nya.",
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
					"PT Pertamina Trans Kontinental's Surabaya port needed Remain-On-Board (ROB) bunker fuel figures for its light vessels. Calculating them by hand was slow and error-prone.",
				],
				id: [
					"Pelabuhan Surabaya PT Pertamina Trans Kontinental membutuhkan angka bahan bakar bunker Remain-On-Board (ROB) untuk kapal-kapal ringannya. Perhitungan manual berjalan lambat dan rawan salah.",
				],
			},
		},
		{
			segLabel: { en: "My role", id: "Peran" },
			heading: { en: "What I owned", id: "Tanggung jawab saya" },
			paragraphs: {
				en: [
					"In a team of four students I was the back-end developer. I implemented the ROB calculation on Odoo and Python, wrote the RESTful APIs behind the Android app that my teammates built, and deployed the system.",
				],
				id: [
					"Dalam tim beranggotakan empat mahasiswa, saya berperan sebagai pengembang back end. Saya mengimplementasikan perhitungan ROB di Odoo dan Python, menulis RESTful API untuk aplikasi Android yang dibangun rekan setim, dan melakukan deployment sistem.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"Automated Remain-On-Board (ROB) calculation logic.",
					"RESTful APIs on Odoo serving the Android app.",
					"A web application for bunker calculation and identification.",
					"Back end and web app deployed to a VPS.",
				],
				id: [
					"Logika perhitungan Remain-On-Board (ROB) otomatis.",
					"RESTful API di Odoo untuk aplikasi Android.",
					"Aplikasi web untuk perhitungan dan identifikasi bunker.",
					"Back end dan aplikasi web di-deploy ke VPS.",
				],
			},
		},
		{
			segLabel: { en: "Outcome", id: "Hasil" },
			heading: { en: "Impact", id: "Dampak" },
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
					"Calculations that took several minutes by hand now run instantly, and the system's results matched the manual calculations.",
				],
				id: [
					"Perhitungan yang sebelumnya memakan beberapa menit secara manual kini selesai seketika, dan hasil sistem sesuai dengan perhitungan manual.",
				],
			},
		},
	],
};
