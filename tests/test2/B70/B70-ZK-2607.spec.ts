import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2607Test.scala.
test("B70-ZK-2607", async ({ page }) => {
	await runZTL();
	const options = page.locator("zk=.z-selectbox option");
	await expect(options).toHaveCount(2);
	await expect(options.nth(0)).toHaveText("renderer1");
	await expect(options.nth(1)).toHaveText("renderer1");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-selectbox")).toContainText("renderer2"); // the click's change has arrived
	await expect(options).toHaveCount(2);
	await expect(options.nth(0)).toHaveText("renderer2");
	await expect(options.nth(1)).toHaveText("renderer2");
});
