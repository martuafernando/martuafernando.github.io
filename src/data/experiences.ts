import type { TimelineNode } from "~/domain/experience";

export const timeline: TimelineNode[] = [
	{
		period: { en: "Feb 2025 – Present", id: "Feb 2025 – Sekarang" },
		title: { en: "Data Engineer", id: "Data Engineer" },
		org: { en: "Bank Negara Indonesia", id: "Bank Negara Indonesia" },
		current: true,
		subRoles: [
			{
				role: {
					en: "Data Engineer · Full-time",
					id: "Data Engineer · Karyawan Tetap",
				},
				meta: { en: "Feb 2026 – Present", id: "Feb 2026 – Sekarang" },
			},
			{
				role: {
					en: "Officer Development Program · Contract",
					id: "Officer Development Program · Kontrak",
				},
				meta: { en: "Feb 2025 – Feb 2026", id: "Feb 2025 – Feb 2026" },
			},
		],
		points: {
			en: [
				"Brought in Superset for data visualisation and wrote plugins to connect it to our data pipelines.",
			],
			id: [
				"Mengusulkan Superset untuk visualisasi data dan membuat plugin agar terhubung ke data pipeline.",
			],
		},
	},
	{
		period: { en: "Dec 2022 – Dec 2024", id: "Des 2022 – Des 2024" },
		badge: { en: "2 years", id: "2 tahun" },
		title: { en: "Software Engineer", id: "Software Engineer" },
		org: { en: "eHealth.co.id", id: "eHealth.co.id" },
		subRoles: [
			{
				role: {
					en: "Software Engineer · Freelance",
					id: "Software Engineer · Lepas",
				},
				meta: {
					en: "Oct 2024 – Dec 2024 · Remote",
					id: "Okt 2024 – Des 2024 · Jarak jauh",
				},
			},
			{
				role: {
					en: "Software Engineer · Internship",
					id: "Software Engineer · Magang",
				},
				meta: {
					en: "Mar 2024 – Oct 2024 · Remote",
					id: "Mar 2024 – Okt 2024 · Jarak jauh",
				},
			},
			{
				role: {
					en: "Junior Software Engineer · Internship",
					id: "Junior Software Engineer · Magang",
				},
				meta: {
					en: "Dec 2022 – Mar 2024 · Remote",
					id: "Des 2022 – Mar 2024 · Jarak jauh",
				},
			},
		],
		points: {
			en: [
				"Built features for a FHIR/HL7 medical records platform in TypeScript, Python, Kotlin and Odoo.",
				"Reviewed pull requests and wrote test cases before releases.",
				"Tracked down and fixed bugs to make the system more stable.",
			],
			id: [
				"Membuat fitur untuk platform rekam medis FHIR/HL7 dengan TypeScript, Python, Kotlin, dan Odoo.",
				"Me-review pull request dan menulis test case sebelum rilis.",
				"Mencari dan memperbaiki bug agar sistem lebih stabil.",
			],
		},
	},
	{
		period: { en: "Aug 2022 – Dec 2023", id: "Agu 2022 – Des 2023" },
		badge: { en: "1 yr 5 mos", id: "1 thn 5 bln" },
		title: { en: "Practicum Assistant", id: "Asisten Praktikum" },
		org: { en: "ITS", id: "ITS" },
		subRoles: [
			{
				role: { en: "Computer Networking", id: "Jaringan Komputer" },
				meta: { en: "Aug 2023 – Dec 2023", id: "Agu 2023 – Des 2023" },
			},
			{
				role: { en: "Operating Systems", id: "Sistem Operasi" },
				meta: { en: "Feb 2023 – Jun 2023", id: "Feb 2023 – Jun 2023" },
			},
			{
				role: { en: "Data Structures", id: "Struktur Data" },
				meta: { en: "Aug 2022 – Dec 2022", id: "Agu 2022 – Des 2022" },
			},
		],
		points: {
			en: [
				"Wrote lab modules and taught computer science basics to undergraduates.",
				"Worked with the other assistants to run the lab sessions.",
			],
			id: [
				"Menyusun modul praktikum dan mengajar dasar ilmu komputer untuk mahasiswa S1.",
				"Bekerja bersama asisten lain untuk menjalankan sesi praktikum.",
			],
		},
	},
	{
		period: { en: "2022 – 2023", id: "2022 – 2023" },
		badge: { en: "1 year", id: "1 tahun" },
		title: { en: "Product Design Assistant", id: "Asisten Desain Produk" },
		org: {
			en: "Paideia Educational Solutions",
			id: "Paideia Educational Solutions",
		},
		points: {
			en: [
				"Redesigned UI components in Figma so they were easier to use and more consistent.",
				"Designed flows for new features and revised them after design reviews.",
			],
			id: [
				"Mendesain ulang komponen UI di Figma agar lebih mudah dipakai dan konsisten.",
				"Merancang alur fitur baru dan merevisinya setelah design review.",
			],
		},
	},
];
