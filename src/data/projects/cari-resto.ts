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
		en: "A restaurant catalogue Progressive Web App in plain JavaScript: browse restaurants from a public API, read their details and reviews, and save favourites on your device.",
		id: "Progressive Web App katalog restoran dengan JavaScript murni: jelajahi restoran dari API publik, baca detail dan ulasannya, lalu simpan favorit di perangkat Anda.",
	},
	cardSummary: {
		en: "Installable restaurant catalogue with offline caching and saved favourites.",
		id: "Katalog restoran yang dapat diinstal, dengan cache offline dan daftar favorit.",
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
					"This was a Dicoding course submission: build a restaurant catalogue that works as a Progressive Web App and is covered by automated tests.",
				],
				id: [
					"Proyek ini adalah tugas kelas Dicoding: membangun katalog restoran yang berjalan sebagai Progressive Web App dan diuji secara otomatis.",
				],
			},
		},
		{
			segLabel: { en: "My role", id: "Peran" },
			heading: { en: "What I contributed", id: "Yang dikerjakan" },
			paragraphs: {
				en: [
					"I designed the interface and built it on my own with HTML, CSS and JavaScript, using Web Components instead of a UI framework and webpack for the build.",
				],
				id: [
					"Saya merancang tampilan dan membangunnya sendiri dengan HTML, CSS, dan JavaScript, memakai Web Components alih-alih framework UI, serta webpack untuk build.",
				],
			},
		},
		{
			segLabel: { en: "The build", id: "Proses pembuatan" },
			heading: { en: "What I built", id: "Yang dibangun" },
			checks: {
				en: [
					"A Progressive Web App that is installable and caches its assets for offline use.",
					"Favourite restaurants saved in the browser with IndexedDB.",
					"Lazy-loaded images and a layout that adapts from phone to desktop.",
					"Unit, integration and end-to-end tests around the favourites flow.",
				],
				id: [
					"Progressive Web App yang dapat diinstal dan menyimpan aset dalam cache untuk penggunaan offline.",
					"Restoran favorit disimpan di browser dengan IndexedDB.",
					"Gambar dimuat secara lazy dan layout menyesuaikan dari ponsel hingga desktop.",
					"Unit, integration, dan end-to-end test untuk alur favorit.",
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
					"Building without a UI framework made the browser platform concrete: components, caching, storage and testing are all things you have to wire up yourself.",
				],
				id: [
					"Membangun tanpa framework UI membuat platform browser terasa nyata: komponen, cache, penyimpanan, dan pengujian harus dirangkai sendiri.",
				],
			},
		},
	],
};
