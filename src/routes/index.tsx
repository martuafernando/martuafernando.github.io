import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { About, Experience, Hero, Work } from "~/components/sections";
import { about, profile, socials } from "~/data/site";

export default component$(() => {
	return (
		<>
			<Hero />
			<Work />
			<About />
			<Experience />
		</>
	);
});

const description = `${profile.name} — data engineer building data pipelines and enterprise systems, with a background in healthcare software.`;

export const head: DocumentHead = {
	title: `${profile.name} — Data Engineer`,
	meta: [{ name: "description", content: description }],
	scripts: [
		{
			key: "person",
			props: { type: "application/ld+json" },
			script: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Person",
				name: profile.name,
				url: "https://martuafernando.github.io/",
				image: `https://martuafernando.github.io${about.photo.src}`,
				jobTitle: "Data Engineer",
				worksFor: { "@type": "Organization", name: "Bank Negara Indonesia" },
				alumniOf: {
					"@type": "CollegeOrUniversity",
					name: "Institut Teknologi Sepuluh Nopember",
				},
				sameAs: socials.map((social) => social.href),
			}),
		},
	],
};
