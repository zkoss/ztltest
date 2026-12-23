import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1990036Test.scala.
test("B30-1990036", async ({ page }) => {
	await runZTL(
		`<zk>
			<window id="w1" left="200px" top="0px" border="normal" width="550px" height="300px" sizable="true" mode="overlapped" title="Window One">
				Please Click "Window Three", then the "Window Three" window should be in front of the "Window One"
			</window>
			<window id="w2" border="normal" width="350px" height="200px" sizable="true" mode="overlapped" title="Window Two">
				<window id="w3" border="normal" width="250px" height="100px" sizable="true" mode="overlapped" title="Window Three">
					Click Me, then the window should be in front of the "Window One"
				</window>
			</window>
		</zk>`,
	);
	const w1 = page.locator("zk=$w1");
	const w3 = page.locator("zk=$w3");

	// Click on Window Three
	await page.locator("zk=span:contains(Click Me)").click();

	// Record z-index value of both windows

	// The z-index of window Three should be greater than the value of Window One
	await expect
		.poll(async () => parseInt(await prop(w3, "style.zIndex")) > parseInt(await prop(w1, "style.zIndex")), {
			message: "The Window Three must be in front of Window One",
		})
		.toBe(true);
});
