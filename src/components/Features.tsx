import siteConfig from "../config/site";

export default function Features() {
	const { kicker, heading, items } = siteConfig.features;

	return (
		<section id="features" className="mt-8">
			<p className="island-kicker mb-3">{kicker}</p>
			<h2 className="display-title mb-6 text-2xl font-bold tracking-tight text-[var(--sea-ink)] sm:text-3xl">
				{heading}
			</h2>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{items.map(({ icon: Icon, title, description }, index) => (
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
						<p className="m-0 text-sm text-[var(--sea-ink-soft)]">{description}</p>
					</article>
				))}
			</div>
		</section>
	);
}
