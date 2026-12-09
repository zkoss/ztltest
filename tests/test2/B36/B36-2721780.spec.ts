import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2721780Test.scala.
test("B36-2721780", async ({ page }) => {
	await runZTL(
		`<zk>
			Resize the outer window, the inner most window should not change.
			<window id="out" border="normal" title="." sizable="true"
				mode="overlapped" width="500px" height="500px">
				<window id="middle" border="normal" width="300px" height="300px">
					<window id="innermost" border="normal" width="100px"
						height="100px" sizable="true" mode="overlapped">

					</window>
				</window>
			</window>
		</zk>`,
	);
	const innerWin = page.locator("zk=$innermost");
	const oldHeight = await measure(innerWin, "outerHeight");
	const oldWidth = await measure(innerWin, "outerWidth");
	// the outer window's title bar
	await dragdropTo(page.locator("zk=$out").locator("zkn=cap"), { x: 2, y: 2 }, { x: 100, y: 100 });
	await expect(measure(innerWin, "outerHeight")).toBe(oldHeight);
	await expect(measure(innerWin, "outerWidth")).toBe(oldWidth);
});
