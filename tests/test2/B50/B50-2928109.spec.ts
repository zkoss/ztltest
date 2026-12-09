import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2928109Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
test("B50-2928109", async ({ page }) => {
	await runZTL(
		`<zk>
			If you see in the "my window" the content sentence "my window is here" is in
			the same line then it is OK; otherwise if the "here" is wrapped to the 2nd
			line because window is too narrow, it is bug.
			<window title="my window" border="normal" hflex="min">
				my window is here
			</window>
		</zk>`,
	);
	const cave = page.locator("zk=.z-window-embedded").locator("zkn=cave"); // its content area
	await expect(measure(cave, "height")).toBeLessThan(24);
});
