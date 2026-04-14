import {
	RiRocketLine,
	RiStackLine,
	RiShieldLine,
	RiFlashlightLine,
} from "@remixicon/react";

// TODO: Update features to match your product or content
const features = [
	{
		icon: RiRocketLine,
		title: "Fast by Default",
		description: "Built for speed with modern tooling and optimised delivery.",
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
];

export default function Features() {
	return (
		<section id="features" className="mt-8">
			{/* TODO: Update section label and heading */}
			<p className="island-kicker mb-3">Features</p>
			<h2 className="display-title mb-6 text-2xl font-bold tracking-tight text-[var(--sea-ink)] sm:text-3xl">
				Everything you need to get started.
			</h2>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{features.map(({ icon: Icon, title, description }, index) => (
					<article
						key={title}
						className="island-shell feature-card rise-in rounded-2xl p-5"
						style={{ animationDelay: `${index * 90 + 80}ms` }}
					>
						<div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(79,184,178,0.14)] text-[var(--lagoon-deep)]">
							<Icon size={18} />
						</div>
						<h3 className="mb-2 text-base font-semibold text-[var(--sea-ink)]">
							{title}
						</h3>
						<p className="m-0 text-sm text-[var(--sea-ink-soft)]">
							{description}
						</p>
					</article>
				))}
			</div>
		</section>
	);
}
