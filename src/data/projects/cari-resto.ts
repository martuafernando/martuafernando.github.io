import type { Project } from "~/domain/project";

export const cariResto: Project = {
	slug: "cari-resto",
	title: "Cari Resto",
	detailTitle: "Cari Resto",
	eyebrow: {
		en: "Dicoding course project · 2023",
		id: "Proyek kelas Dicoding · 2023",
	},
	year: "2023",
	summary: {
		en: "A restaurant catalogue you can install on your phone. Browse restaurants, read reviews and save your favourites. Written in plain JavaScript.",
		id: "Katalog restoran yang bisa dipasang di ponsel. Lihat daftar restoran, baca ulasan, dan simpan favorit Anda. Ditulis dengan JavaScript biasa.",
	},
	cardSummary: {
		en: "An installable restaurant catalogue with saved favourites.",
		id: "Katalog restoran yang bisa dipasang, lengkap dengan daftar favorit.",
	},
	tags: ["JavaScript", "PWA", "IndexedDB"],
	cover: {
		src: "/images/projects/cari-resto/cover.webp",
		alt: {
			en: "Cari Resto home page: search banner, feature cards and restaurant list",
			id: "Beranda Cari Resto: banner pencarian, kartu fitur, dan daftar restoran",
		},
		width: 900,
		height: 563,
	},
	gallery: [
		{
			src: "/images/projects/cari-resto/home-page.webp",
			alt: {
				en: "Full home page with hero banner, feature cards and a grid of restaurants",
				id: "Halaman beranda lengkap dengan banner, kartu fitur, dan kumpulan restoran",
			},
			width: 900,
			height: 1600,
		},
		{
			src: "/images/projects/cari-resto/detail-page.webp",
			alt: {
				en: "Restaurant detail page with description, address, menu and a favourite button",
				id: "Halaman detail restoran dengan deskripsi, alamat, menu, dan tombol favorit",
			},
			width: 1600,
			height: 900,
		},
		{
			src: "/images/projects/cari-resto/favorite-page.webp",
			alt: {
				en: "Favourites page listing three saved restaurants",
				id: "Halaman favorit berisi tiga restoran tersimpan",
			},
			width: 1600,
			height: 900,
		},
	],
	role: { en: "Designer & Developer", id: "Desainer & Pengembang" },
	engagement: {
		en: "Solo course submission",
		id: "Tugas kelas mandiri",
	},
	stack: [
		"JavaScript",
		"Web Components",
		"Service Worker",
		"IndexedDB (idb)",
		"webpack",
		"Jasmine + Karma",
		"CodeceptJS",
	],
	delivered: {
		en: [
			"Installable PWA with offline caching",
			"Favourites stored in IndexedDB",
			"Restaurant details and reviews",
			"Unit, integration and end-to-end tests",
		],
		id: [
			"PWA yang dapat diinstal dengan cache offline",
			"Favorit tersimpan di IndexedDB",
			"Detail dan ulasan restoran",
			"Unit, integration, dan end-to-end test",
		],
	},
	links: {
		live: "https://martuafernando.github.io/katalog-restoran/",
		source: "https://github.com/martuafernando/katalog-restoran",
		liveNote: {
			en: "The demo loads its data from Dicoding's public restaurant API. If that service is down or blocks the request, the list will not appear.",
			id: "Demo mengambil data dari API restoran publik milik Dicoding. Jika layanan tersebut tidak aktif atau menolak permintaan, daftar restoran tidak akan muncul.",
		},
	},
	caseStudy: [
		{
			segLabel: { en: "The problem", id: "Masalah" },
			heading: { en: "Why it needed building", id: "Latar belakang" },
			paragraphs: {
				en: [
					"I made this for a Dicoding course. The task was a restaurant catalogue that works as a Progressive Web App and has automated tests.",
				],
				id: [
					"Ini tugas dari kelas Dicoding: membuat katalog restoran berbentuk Progressive Web App yang punya pengujian otomatis.",
				],
			},
		},
		{
			segLabel: { en: "My role", id: "Peran" },
			heading: { en: "What I contributed", id: "Yang dikerjakan" },
			paragraphs: {
				en: [
					"I designed and built it myself with HTML, CSS and JavaScript. I used Web Components instead of a UI framework, and webpack to bundle it.",
				],
				id: [
					"Saya mendesain dan membuatnya sendiri dengan HTML, CSS, dan JavaScript. Saya memakai Web Components, bukan framework UI, dan webpack untuk bundling.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"It can be installed, and caches its files for offline use.",
					"Favourites are saved in the browser with IndexedDB.",
					"Images load as you scroll, and the layout works on phones and desktops.",
					"Unit, integration and end-to-end tests for the favourites feature.",
				],
				id: [
					"Bisa dipasang, dan file-nya disimpan di cache untuk dipakai offline.",
					"Daftar favorit disimpan di browser dengan IndexedDB.",
					"Gambar dimuat saat dibutuhkan, dan tampilannya pas di ponsel maupun desktop.",
					"Unit, integration, dan end-to-end test untuk fitur favorit.",
				],
			},
		},
		{
			segLabel: { en: "Outcome", id: "Hasil" },
			heading: { en: "What I took away", id: "Pelajaran" },
			impact: [
				{ value: "PWA", label: { en: "installable", id: "dapat diinstal" } },
				{
					value: "3",
					label: { en: "levels of testing", id: "tingkat pengujian" },
				},
				{ value: "0", label: { en: "UI frameworks", id: "framework UI" } },
			],
			paragraphs: {
				en: [
					"Without a framework I had to set up components, caching, storage and tests myself, which taught me how the browser handles each of them.",
				],
				id: [
					"Tanpa framework, saya harus menyiapkan sendiri komponen, cache, penyimpanan, dan pengujian. Dari situ saya jadi paham cara kerja browser.",
				],
			},
		},
	],
};
