import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1885Test.scala.
test("B65-ZK-1885", async ({ page }) => {
	await runZTL();
	const div = page.locator("zk=@div");
	await div.hover();
	await page.mouse.wheel(0, 100);
	await expect(div).not.toHaveJSProperty("scrollTop", 0); // the scroll has finished
	await windowResizeTo(640, 480);
	await expect(measure(div, "scrollTop")).not.toBe(0);
});
