import { component$, isDev } from "@builder.io/qwik";
import {
	QwikCityProvider,
	RouterOutlet,
	ServiceWorkerRegister,
} from "@builder.io/qwik-city";
import { RouterHead } from "./components/router-head/router-head";

import "./global.css";
import { QwikPartytown } from "./components/partytown/partytown";

export default component$(() => {
	const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID;
	/**
	 * The root of a QwikCity site always start with the <QwikCityProvider> component,
	 * immediately followed by the document's <head> and <body>.
	 *
	 * Don't remove the `<head>` and `<body>` elements.
	 */

	return (
		<QwikCityProvider>
			<head>
				<meta charset="utf-8" />
				<meta name="theme-color" content="#ffffff" />
				{/* Set theme before paint to avoid a flash of the wrong theme. */}
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: pre-paint theme + lang guard
					dangerouslySetInnerHTML={`(function(){var el=document.documentElement;try{el.dataset.theme=localStorage.getItem('fs-theme')||'light';el.lang=localStorage.getItem('fs-lang')||'en';if(el.dataset.theme==='dark')document.querySelector('meta[name=theme-color]').content='#0b0e14';}catch(e){el.dataset.theme='light';el.lang='en';}})();`}
				/>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin=""
				/>
				<link
					rel="stylesheet"
					href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap"
				/>
				{!isDev && (
					<link
						rel="manifest"
						href={`${import.meta.env.BASE_URL}manifest.json`}
					/>
				)}
				{googleAnalyticsId && (
					<>
						<QwikPartytown forward={["gtag", "dataLayer.push"]} />

						<script
							async
							type="text/partytown"
							src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
						/>
						<script
							type="text/partytown"
							// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
							dangerouslySetInnerHTML={`
								window.dataLayer = window.dataLayer || [];
								window.gtag = function() {
								  dataLayer.push(arguments);
								}
								gtag('js', new Date());
								gtag('config', '${googleAnalyticsId}');
							`}
						/>
					</>
				)}

				<RouterHead />
			</head>
			<body>
				<RouterOutlet />
				{!isDev && <ServiceWorkerRegister />}
			</body>
		</QwikCityProvider>
	);
});
