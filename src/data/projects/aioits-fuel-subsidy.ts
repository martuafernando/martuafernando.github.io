import type { Project } from "~/domain/project";

export const aioits: Project = {
	slug: "aioits-fuel-subsidy",
	title: "AIOITS Fuel Subsidy",
	detailTitle: "AIOITS Fuel Subsidy",
	eyebrow: {
		en: "Team project · 2023",
		id: "Proyek tim · 2023",
	},
	year: "2023",
	summary: {
		en: "A fuel-station kiosk and its backend. Drivers tap a card, pick a vehicle and fuel, and the system checks whether that vehicle may buy subsidised fuel.",
		id: "Kiosk SPBU beserta backend-nya. Pengendara menempelkan kartu, memilih kendaraan dan BBM, lalu sistem mengecek apakah kendaraan itu boleh membeli BBM subsidi.",
	},
	cardSummary: {
		en: "A card-operated fuel kiosk with subsidy checks.",
		id: "Kiosk BBM berbasis kartu dengan pengecekan subsidi.",
	},
	tags: ["IoT", "Python", "NestJS"],
	cover: {
		src: "/images/projects/aioits-fuel-subsidy/cover.webp",
		alt: {
			en: "Kiosk screen showing the driver balance and registered vehicles",
			id: "Layar kiosk berisi saldo pengguna dan kendaraan terdaftar",
		},
		width: 1280,
		height: 800,
	},
	gallery: [
		{
			src: "/images/projects/aioits-fuel-subsidy/tap-card.webp",
			alt: {
				en: "Kiosk start screen asking the driver to tap a card",
				id: "Layar awal kiosk yang meminta pengguna menempelkan kartu",
			},
			width: 1280,
			height: 800,
		},
		{
			src: "/images/projects/aioits-fuel-subsidy/fuel.webp",
			alt: {
				en: "Fuel type selection with price per litre",
				id: "Pilihan jenis BBM dengan harga per liter",
			},
			width: 1280,
			height: 800,
		},
		{
			src: "/images/projects/aioits-fuel-subsidy/amount.webp",
			alt: {
				en: "Screen for entering the purchase amount",
				id: "Layar untuk memasukkan nominal pengisian",
			},
			width: 1280,
			height: 800,
		},
		{
			src: "/images/projects/aioits-fuel-subsidy/confirm.webp",
			alt: {
				en: "Confirmation screen with vehicle, fuel, litres and total",
				id: "Layar konfirmasi berisi kendaraan, BBM, liter, dan total",
			},
			width: 1280,
			height: 800,
		},
	],
	role: {
		en: "Backend & IoT Developer",
		id: "Developer Backend & IoT",
	},
	engagement: {
		en: "Team project",
		id: "Proyek tim",
	},
	stack: [
		"Python",
		"Tkinter",
		"Raspberry Pi",
		"NFC",
		"NestJS",
		"GraphQL",
		"Prisma",
		"PostgreSQL",
	],
	delivered: {
		en: [
			"Kiosk interface driven by physical buttons",
			"NFC card reading and pump relay control",
			"GraphQL backend with PostgreSQL",
			"Vehicle-based subsidy quota",
		],
		id: [
			"Antarmuka kiosk dengan tombol fisik",
			"Pembacaan kartu NFC dan kontrol relay pompa",
			"Backend GraphQL dengan PostgreSQL",
			"Kuota subsidi berdasarkan kendaraan",
		],
	},
	links: {
		source: "https://github.com/AIOITS/backend",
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
					"The goal was to have subsidised fuel go only to vehicles that qualify for it.",
				],
				id: [
					"Tujuannya agar BBM subsidi hanya dibeli kendaraan yang memang berhak.",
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
					"A Tkinter kiosk on a Raspberry Pi with NFC, buttons and a pump relay.",
					"A NestJS backend for vehicles, licences, fuel history and subsidy requests.",
					"A scheduled job that resets subsidy quotas.",
				],
				id: [
					"Kiosk Tkinter di Raspberry Pi dengan NFC, tombol, dan relay pompa.",
					"Backend NestJS untuk data kendaraan, SIM, riwayat pengisian, dan pengajuan subsidi.",
					"Tugas terjadwal untuk mereset kuota subsidi.",
				],
			},
			paragraphs: {
				en: [
					"The kiosk screenshots were rendered without the hardware, using sample data.",
				],
				id: [
					"Screenshot kiosk dibuat tanpa perangkat keras, memakai data contoh.",
				],
			},
		},
	],
};
