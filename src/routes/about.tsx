import { createFileRoute } from "@tanstack/react-router";
import siteConfig from "../config/site";

export const Route = createFileRoute("/about")({
	component: About,
});

function About() {
	const { kicker, heading, body } = siteConfig.about;

	return (
		<main className="page-wrap px-4 py-12">
			<section className="island-shell rounded-2xl p-6 sm:p-8">
				<p className="island-kicker mb-2">{kicker}</p>
				<h1 className="display-title mb-3 text-4xl font-bold text-[var(--sea-ink)] sm:text-5xl">
					{heading}
				</h1>
				<p className="m-0 max-w-3xl text-base leading-8 text-[var(--sea-ink-soft)]">
					{body}
				</p>
			</section>
		</main>
	);
}
