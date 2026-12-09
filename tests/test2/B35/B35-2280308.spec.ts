import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2280308Test.scala.
test("B35-2280308", async ({ page }) => {
	await runZTL();
	// Scroll the panelchildren
	const pc = page.locator("zk=@panelchildren");
	await pc.hover();
	await page.mouse.wheel(0, await measure(pc, "scrollHeight"));
	await expect(pc).not.toHaveJSProperty("scrollTop", 0); // the scroll has finished
	// Click on submit button
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-errorbox"), "It should be visible an error box").toBeAttached();
});
