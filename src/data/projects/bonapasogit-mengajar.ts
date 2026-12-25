import type { Project } from "~/domain/project";

export const bonapasogit: Project = {
	slug: "bonapasogit-mengajar",
	title: "Bonapasogit Mengajar",
	detailTitle: "Bonapasogit Mengajar",
	eyebrow: {
		en: "Community project · 2021",
		id: "Proyek komunitas · 2021",
	},
	year: "2021",
	summary: {
		en: "A website for an education community, plus a tool that generates event certificates for all participants at once.",
		id: "Website untuk komunitas pendidikan, plus alat untuk membuat sertifikat semua peserta acara sekaligus.",
	},
	cardSummary: {
		en: "A community website and a bulk certificate generator.",
		id: "Website komunitas dan pembuat sertifikat massal.",
	},
	tags: ["Laravel", "PHP", "Bootstrap"],
	cover: {
		src: "/images/projects/bonapasogit-mengajar/cover.webp",
		alt: {
			en: "Bonapasogit Mengajar home page",
			id: "Beranda Bonapasogit Mengajar",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/bonapasogit-mengajar/about.webp",
			alt: {
				en: "About page of the community",
				id: "Halaman tentang komunitas",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/bonapasogit-mengajar/participants.webp",
			alt: {
				en: "Participant list in the certificate generator, with sample names",
				id: "Daftar peserta di pembuat sertifikat, dengan nama contoh",
			},
			width: 1600,
			height: 1000,
		},
		{
			src: "/images/projects/bonapasogit-mengajar/certificate.webp",
			alt: {
				en: "Generated certificate with a sample name",
				id: "Sertifikat hasil generate dengan nama contoh",
			},
			width: 1600,
			height: 1164,
		},
	],
	role: {
		en: "Web Developer",
		id: "Web Developer",
	},
	engagement: {
		en: "Volunteer work",
		id: "Kerja relawan",
	},
	stack: ["PHP", "Laravel", "MySQL", "Bootstrap", "Intervention Image"],
	delivered: {
		en: [
			"Community website",
			"Participant management",
			"Bulk certificate generation",
		],
		id: [
			"Website komunitas",
			"Pengelolaan peserta",
			"Pembuatan sertifikat massal",
		],
	},
	links: {
		source: "https://github.com/Bonapasogit-Mengajar/bonapasogit-website",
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
					"The community runs sharing sessions for students and needed a public page and certificates for attendees.",
				],
				id: [
					"Komunitas ini mengadakan sesi berbagi untuk pelajar dan butuh halaman publik serta sertifikat untuk peserta.",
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
					"Public pages about the community, its volunteers and programmes.",
					"A tool that writes each name, event and date onto a certificate template.",
				],
				id: [
					"Halaman publik tentang komunitas, relawan, dan program kerja.",
					"Alat yang menuliskan nama, acara, dan tanggal tiap peserta ke template sertifikat.",
				],
			},
		},
	],
};
