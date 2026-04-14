import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
	component: About,
});

function About() {
	return (
		<main className="page-wrap px-4 py-12">
			<section className="island-shell rounded-2xl p-6 sm:p-8">
				{/* TODO: Update the kicker label */}
				<p className="island-kicker mb-2">About</p>

				{/* TODO: Update the heading */}
				<h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
					A little bit about us.
				</h1>

				{/* TODO: Update the body copy */}
				<p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
					This is a great place to tell your story — who you are, what you
					build, and why it matters. Keep it honest and human.
				</p>
			</section>
		</main>
	);
}
