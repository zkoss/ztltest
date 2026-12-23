import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_1952402Test.scala.
test("B50-1952402", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();

	const iframe = page.locator("zk=@window iframe").contentFrame();
	await iframe.locator("zk=.z-button").click();
	await expect(iframe.locator("zk=.z-textbox")).toHaveValue("1");
});
