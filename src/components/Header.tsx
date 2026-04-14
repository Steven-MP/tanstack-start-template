import { Link } from "@tanstack/react-router";
import { RiGithubLine } from "@remixicon/react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 backdrop-blur-lg">
			<nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
				{/* Logo — always far left */}
				<h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
					{/* TODO: Update the site name */}
					<Link
						to="/"
						className="inline-flex items-center gap-2 rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-3 py-1.5 text-sm text-[var(--sea-ink)] no-underline shadow-[0_8px_24px_rgba(30,90,72,0.08)] sm:px-4 sm:py-2"
					>
						<span className="h-2 w-2 rounded-full bg-[linear-gradient(90deg,#56c6be,#7ed3bf)]" />
						My App
					</Link>
				</h2>

				{/* Nav links — middle on desktop, full-width row below on mobile */}
				<div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-2 sm:w-auto sm:flex-1 sm:pb-0">
					<Link
						to="/"
						className="nav-link"
						activeProps={{ className: "nav-link is-active" }}
					>
						Home
					</Link>
					<Link
						to="/about"
						className="nav-link"
						activeProps={{ className: "nav-link is-active" }}
					>
						About
					</Link>
				</div>

				{/* Actions — always far right */}
				<div className="ml-auto flex items-center gap-1.5 sm:order-3 sm:ml-auto sm:gap-2">
					{/* TODO: Update href to your GitHub repo, or remove */}
					<a
						href="https://github.com"
						target="_blank"
						rel="noreferrer"
						aria-label="View source on GitHub"
						title="View source on GitHub"
						className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] text-[var(--sea-ink)] shadow-[0_8px_22px_rgba(30,90,72,0.08)] transition hover:-translate-y-0.5 hover:bg-[var(--link-bg-hover)]"
					>
						<RiGithubLine size={18} />
					</a>
					<ThemeToggle />
				</div>
			</nav>
		</header>
	);
}
