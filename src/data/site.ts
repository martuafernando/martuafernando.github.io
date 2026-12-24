import type {
	NavLink,
	SiteImage,
	Social,
	Stat,
	TrustedOrg,
	Value,
} from "~/domain/site";
import type { Localized } from "~/i18n";

export const profile = {
	name: "Martua Fernando",
	email: "martuafernando@proton.me",
	location: "Indonesia",
	/** The LinkedIn profile stands in for a CV. */
	linkedinUrl: "https://www.linkedin.com/in/martuafernando",
};

export const navLinks: NavLink[] = [
	{ href: "#work", label: { en: "Work", id: "Proyek" } },
	{ href: "#about", label: { en: "About", id: "Tentang" } },
	{ href: "#experience", label: { en: "Experience", id: "Pengalaman" } },
	{ href: "#contact", label: { en: "Contact", id: "Kontak" } },
];

export const socials: Social[] = [
	{
		label: "GitHub",
		href: "https://github.com/martuafernando",
		icon: "github",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/martuafernando",
		icon: "linkedin",
	},
	{
		label: "Instagram",
		href: "https://instagram.com/martuafernando",
		icon: "instagram",
	},
];

/**
 * Hero credibility strip, newest first. Every entry is plain text so the set
 * reads as one style. Give *all* entries a one-colour `logo`, or none.
 */
export const trusted: TrustedOrg[] = [
	{ name: "Bank Negara Indonesia" },
	{ name: "eHealth.co.id" },
	{ name: "ITS" },
	{ name: "Paideia Educational Solutions" },
];

export const hero = {
	status: {
		en: "Open to volunteer software engineering projects",
		id: "Terbuka untuk proyek sukarela di bidang software engineering",
	} satisfies Localized,

	headlineHtml: {
		en: 'Building software <span class="accent">you can rely on.</span>',
		id: 'Membangun software yang <span class="accent">bisa diandalkan.</span>',
	} satisfies Localized,

	lede: {
		en: "I work on data pipelines and enterprise systems. Before that, I built healthcare software.",
		id: "Saya mengerjakan data pipeline dan sistem enterprise. Sebelumnya, saya membuat software kesehatan.",
	} satisfies Localized,

	stats: [
		{
			value: "4+",
			label: {
				en: "years building software",
				id: "tahun membangun software",
			},
		},
		{
			value: "3+",
			label: {
				en: "projects shipped",
				id: "proyek dirilis",
			},
		},
	] satisfies Stat[],
};

export const about = {
	photo: {
		src: "/images/about/martua.jpg",
		alt: {
			en: "Portrait of Martua Fernando",
			id: "Foto Martua Fernando",
		},
		width: 640,
		height: 800,
	} satisfies SiteImage,

	location: {
		en: "Indonesia",
		id: "Indonesia",
	} satisfies Localized,

	heading: {
		en: "I like systems that stay simple.",
		id: "Saya suka sistem yang tetap sederhana.",
	} satisfies Localized,

	paragraphs: [
		{
			en: "I'm Fernando. Most of my work is <strong>backend</strong>, <strong>data pipelines</strong> and business software.",
			id: "Saya Fernando. Kebanyakan yang saya kerjakan adalah <strong>backend</strong>, <strong>data pipeline</strong>, dan software untuk kebutuhan bisnis.",
		},
		{
			en: "These days I build data pipelines at <strong>Bank Negara Indonesia</strong>. Before that I worked on a <strong>FHIR/HL7</strong> medical records platform at eHealth, and helped teach networking, operating systems and data structures labs at ITS.",
			id: "Sekarang saya membuat data pipeline di <strong>Bank Negara Indonesia</strong>. Sebelumnya saya mengerjakan platform rekam medis <strong>FHIR/HL7</strong> di eHealth, dan menjadi asisten praktikum jaringan komputer, sistem operasi, dan struktur data di ITS.",
		},
		{
			en: "I studied Information Technology (B.Sc.) at <strong>Institut Teknologi Sepuluh Nopember (ITS)</strong>.",
			id: "Saya lulusan S1 Teknologi Informasi dari <strong>Institut Teknologi Sepuluh Nopember (ITS)</strong>.",
		},
	] satisfies Localized[],

	stackLabel: {
		en: "Tools I use",
		id: "Yang biasa saya pakai",
	} satisfies Localized,
	stack: [
		"TypeScript",
		"Python",
		"Kotlin",
		"Flutter",
		"PostgreSQL",
		"Odoo",
		"Superset",
		"Docker",
	],

	focusLabel: {
		en: "What I've worked on",
		id: "Yang pernah saya kerjakan",
	} satisfies Localized,

	focus: [
		{
			k: "01",
			title: { en: "Data engineering", id: "Data engineering" },
			body: {
				en: "I brought Superset to Bank Negara Indonesia and wrote the plugins that connect it to our data pipelines.",
				id: "Saya mengusulkan pemakaian Superset di Bank Negara Indonesia dan membuat plugin untuk menghubungkannya ke data pipeline.",
			},
		},
		{
			k: "02",
			title: { en: "Healthcare software", id: "Software kesehatan" },
			body: {
				en: "Features for a FHIR/HL7 medical records platform, using TypeScript, Python, Kotlin and Odoo.",
				id: "Fitur untuk platform rekam medis FHIR/HL7 dengan TypeScript, Python, Kotlin, dan Odoo.",
			},
		},
		{
			k: "03",
			title: { en: "Backend & enterprise", id: "Backend & enterprise" },
			body: {
				en: "REST APIs and fuel calculations on Odoo and PostgreSQL for a Pertamina subsidiary.",
				id: "REST API dan perhitungan bahan bakar di Odoo dan PostgreSQL untuk anak usaha Pertamina.",
			},
		},
	] satisfies Value[],
};
