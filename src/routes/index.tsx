import { createFileRoute } from "@tanstack/react-router";
import Hero from "../components/Hero";
import Features from "../components/Features";
import CTA from "../components/CTA";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="page-wrap px-4 pb-8 pt-14">
			<Hero />
			<Features />
			<CTA />
		</main>
	);
}
