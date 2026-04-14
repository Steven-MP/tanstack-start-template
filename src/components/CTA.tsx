import { Link } from "@tanstack/react-router";

export default function CTA() {
	return (
		<section className="island-shell mt-8 rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-14">
			{/* TODO: Update CTA heading */}
			<h2 className="display-title mb-4 text-2xl font-bold tracking-tight text-[var(--sea-ink)] sm:text-4xl">
				Ready to get started?
			</h2>

			{/* TODO: Update CTA subtext */}
			<p className="mx-auto mb-8 max-w-xl text-base text-[var(--sea-ink-soft)]">
				Jump in and start building. Everything is set up and ready for you.
			</p>

			{/* TODO: Update CTA label and destination */}
			<Link
				to="/about"
				className="inline-block rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-6 py-3 text-sm font-semibold text-[var(--lagoon-deep)] no-underline transition hover:-translate-y-0.5 hover:bg-[rgba(79,184,178,0.24)]"
			>
				Get started
			</Link>
		</section>
	);
}
