import { readFileSync } from "fs";

// The tests known to fail, from known-failures.json: one entry per cause, with its ticket (empty until filed), why
// the tests fail (failsBecause), the platforms and themes they fail in and the tests' ids. They're skipped there
// unless KNOWN_FAILURES=run (playwright.config.ts). A test that fails on a platform for several causes is in each
// cause's entry, as it fails there until all are fixed. The platforms are CI's, a project's name without its lane;
// the themes are CI's THEME choices, and a run without THEME gets the server's default, Marble from ZK 11 on.
const PLATFORMS = ["chrome", "edge", "firefox", "webkit", "ipad", "android"];
const THEMES = ["marble", "iceblue"];
export function platformOf(project: string): string {
	return project.split("-")[0]; // chrome-a11y → chrome
}
type KnownFailure = { ticket: string; failsBecause: string; platforms: string[]; themes: string[]; tests: string[] };
export const KNOWN_FAILURES = readKnownFailures();
function readKnownFailures(): KnownFailure[] {
	const file = "known-failures.json";
	let causes: KnownFailure[];
	try {
		causes = JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), "utf8"));
	} catch (e) {
		throw new Error(`${file}: ${(e as Error).message}`);
	}
	for (const { ticket, failsBecause, platforms, themes, tests } of causes) {
		if (
			typeof ticket !== "string" ||
			!failsBecause ||
			!Array.isArray(platforms) ||
			!Array.isArray(themes) ||
			!Array.isArray(tests)
		)
			throw new Error(
				`${file}: each entry needs ticket (empty until filed), failsBecause, platforms, themes and tests`,
			);
		for (const n of platforms)
			if (!PLATFORMS.includes(n)) throw new Error(`${file}: "${failsBecause}": no platform named "${n}"`);
		for (const n of themes)
			if (!THEMES.includes(n)) throw new Error(`${file}: "${failsBecause}": no theme named "${n}"`);
		const twice = tests.find((t, i) => tests.indexOf(t) !== i);
		if (twice) throw new Error(`${file}: "${failsBecause}": ${twice} is listed twice`);
	}
	return causes;
}
