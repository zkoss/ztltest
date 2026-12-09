import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_985Test.scala.
test("B60-ZK-985", async ({ page }) => {
	await runZTL();
	const tbx = page.locator("zk=$tbx");
	await tbx.fill("asdf");
	await blurField(tbx);
	await page.locator("zk=$btn").click();
	await expect(prop(page.locator("zk=$lb"), "innerHTML"), "Textbox should not be cleared").toContain("asdf");
});
