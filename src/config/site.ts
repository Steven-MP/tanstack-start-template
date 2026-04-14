import {
	RiRocketLine,
	RiStackLine,
	RiShieldLine,
	RiFlashlightLine,
	type RemixiconComponentType,
} from "@remixicon/react";

// ---------------------------------------------------------------------------
// Site configuration — edit this file to customise your site.
// All text, links, and metadata used across the app are sourced from here.
// ---------------------------------------------------------------------------

export interface FeatureItem {
	icon: RemixiconComponentType;
	title: string;
	description: string;
}

const siteConfig = {
	// -------------------------------------------------------------------------
	// Core identity
	// -------------------------------------------------------------------------
	name: "My App",
	tagline: "Built with TanStack Start",
	description:
		"A short description of what you do or what this site is about.",
	author: "Your Name",

	// -------------------------------------------------------------------------
	// External URLs
	// Update github to point to your repository.
	// -------------------------------------------------------------------------
	github: "https://github.com",

	// -------------------------------------------------------------------------
	// Meta tags — used in <head> for SEO and browser tab title.
	// -------------------------------------------------------------------------
	meta: {
		title: "My App",
		description:
			"A short description of what you do or what this site is about.",
	},

	// -------------------------------------------------------------------------
	// Hero section — the first thing visitors see on the home page.
	// -------------------------------------------------------------------------
	hero: {
		kicker: "Welcome",
		headline: "Your headline goes here.",
		subheading:
			"A short description of what you do or what this site is about. Keep it concise and compelling.",
		primaryCta: {
			label: "Learn more",
			to: "/about" as const,
		},
		secondaryCta: {
			label: "See features",
			href: "#features",
		},
	},

	// -------------------------------------------------------------------------
	// Features section — update icons, titles, and descriptions.
	// Icons come from Remix Icons: https://remixicons.com
	// -------------------------------------------------------------------------
	features: {
		kicker: "Features",
		heading: "Everything you need to get started.",
		items: [
			{
				icon: RiRocketLine,
				title: "Fast by Default",
				description:
					"Built for speed with modern tooling and optimised delivery.",
			},
			{
				icon: RiStackLine,
				title: "Composable",
				description:
					"Mix and match components to build exactly what you need, nothing more.",
			},
			{
				icon: RiShieldLine,
				title: "Reliable",
				description:
					"Type-safe from top to bottom so you catch mistakes before users do.",
			},
			{
				icon: RiFlashlightLine,
				title: "Easy to Extend",
				description:
					"Add routes, components, and integrations without fighting the framework.",
			},
		] satisfies FeatureItem[],
	},

	// -------------------------------------------------------------------------
	// Call-to-action section — bottom of the home page.
	// -------------------------------------------------------------------------
	cta: {
		heading: "Ready to get started?",
		subtext:
			"Jump in and start building. Everything is set up and ready for you.",
		button: {
			label: "Get started",
			to: "/about" as const,
		},
	},

	// -------------------------------------------------------------------------
	// About page
	// -------------------------------------------------------------------------
	about: {
		kicker: "About",
		heading: "A little bit about us.",
		body: "This is a great place to tell your story — who you are, what you build, and why it matters. Keep it honest and human.",
	},
} as const satisfies {
	name: string;
	tagline: string;
	description: string;
	author: string;
	github: string;
	meta: { title: string; description: string };
	hero: {
		kicker: string;
		headline: string;
		subheading: string;
		primaryCta: { label: string; to: string };
		secondaryCta: { label: string; href: string };
	};
	features: { kicker: string; heading: string; items: FeatureItem[] };
	cta: { heading: string; subtext: string; button: { label: string; to: string } };
	about: { kicker: string; heading: string; body: string };
};

export default siteConfig;
