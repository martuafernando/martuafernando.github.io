import type { Project } from "~/domain/project";

export const kopiSeken: Project = {
	slug: "kopi-seken",
	title: "Kopi Seken",
	detailTitle: "Kopi Seken",
	eyebrow: {
		en: "Team project · 2025",
		id: "Proyek tim · 2025",
	},
	year: "2025",
	summary: {
		en: "A mobile web app for ordering coffee. Customers pick a drink and size, check the cart, and pay at the cashier with a payment code.",
		id: "Aplikasi web mobile untuk memesan kopi. Pelanggan memilih minuman dan ukuran, mengecek keranjang, lalu membayar di kasir dengan kode bayar.",
	},
	cardSummary: {
		en: "Order coffee from your phone and pay at the cashier.",
		id: "Pesan kopi dari ponsel, bayar di kasir.",
	},
	tags: ["Next.js", "React", "Tailwind CSS"],
	cover: {
		src: "/images/projects/kopi-seken/cover.webp",
		alt: {
			en: "Product detail, menu and cart screens of the coffee ordering app",
			id: "Layar detail produk, menu, dan keranjang aplikasi pesan kopi",
		},
		width: 1600,
		height: 1000,
	},
	gallery: [
		{
			src: "/images/projects/kopi-seken/menu.webp",
			alt: {
				en: "Menu with search and category filters",
				id: "Menu dengan pencarian dan filter kategori",
			},
			width: 780,
			height: 1688,
		},
		{
			src: "/images/projects/kopi-seken/product.webp",
			alt: {
				en: "Product page with size and quantity",
				id: "Halaman produk dengan pilihan ukuran dan jumlah",
			},
			width: 780,
			height: 1688,
		},
		{
			src: "/images/projects/kopi-seken/cart.webp",
			alt: {
				en: "Cart with a note field and total price",
				id: "Keranjang dengan kolom catatan dan total harga",
			},
			width: 780,
			height: 1688,
		},
		{
			src: "/images/projects/kopi-seken/payment.webp",
			alt: {
				en: "Payment page with a sample payment code",
				id: "Halaman pembayaran dengan contoh kode bayar",
			},
			width: 780,
			height: 1688,
		},
	],
	role: {
		en: "Frontend Developer",
		id: "Frontend Developer",
	},
	engagement: {
		en: "Team project",
		id: "Proyek tim",
	},
	stack: ["Next.js", "React", "Tailwind CSS", "Material UI", "Axios"],
	delivered: {
		en: [
			"Menu with search and categories",
			"Product detail and cart",
			"Payment code and status check",
			"Layout made for phones",
		],
		id: [
			"Menu dengan pencarian dan kategori",
			"Detail produk dan keranjang",
			"Kode bayar dan cek status",
			"Tampilan untuk ponsel",
		],
	},
	links: {},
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
				en: ["Our team built the front end of a coffee shop ordering app."],
				id: ["Tim kami membuat front end aplikasi pemesanan untuk kedai kopi."],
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
					"A product list that can be searched and filtered.",
					"A bottom sheet for choosing size and quantity.",
					"A cart saved in the browser and an order sent to the back end.",
				],
				id: [
					"Daftar produk yang bisa dicari dan difilter.",
					"Bottom sheet untuk memilih ukuran dan jumlah.",
					"Keranjang disimpan di browser, lalu pesanan dikirim ke back end.",
				],
			},
			paragraphs: {
				en: ["The screenshots use sample menu data and placeholder photos."],
				id: ["Screenshot memakai data menu contoh dan foto placeholder."],
			},
		},
	],
};
