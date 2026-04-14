import { Link } from "@tanstack/react-router";

export default function Hero() {
	return (
		<section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
			<div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
			<div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />

			{/* TODO: Update the kicker label */}
			<p className="island-kicker mb-3">Welcome</p>

			{/* TODO: Update the headline */}
			<h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-[var(--sea-ink)] sm:text-6xl">
				Your headline goes here.
			</h1>

			{/* TODO: Update the subheading */}
			<p className="mb-8 max-w-2xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
				A short description of what you do or what this site is about. Keep it
				concise and compelling.
			</p>

			<div className="flex flex-wrap gap-3">
				{/* TODO: Update primary CTA label and link */}
				<Link
					to="/about"
					className="rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-5 py-2.5 text-sm font-semibold text-[var(--lagoon-deep)] no-underline transition hover:-translate-y-0.5 hover:bg-[rgba(79,184,178,0.24)]"
				>
					Learn more
				</Link>
				{/* TODO: Update secondary CTA label and link (or remove) */}
				<a
					href="#features"
					className="rounded-full border border-[rgba(23,58,64,0.2)] bg-white/50 px-5 py-2.5 text-sm font-semibold text-[var(--sea-ink)] no-underline transition hover:-translate-y-0.5 hover:border-[rgba(23,58,64,0.35)]"
				>
					See features
				</a>
			</div>
		</section>
	);
}
