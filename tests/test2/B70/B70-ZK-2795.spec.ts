import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2795Test.scala.
test("B70-ZK-2795", async ({ page }) => {
	await runZTL();
	const testLabel = page.locator("zk=$testLabel");
	await page.locator("zk=@a").click();

	await page.locator("zk=@popup").click();

	const textbox = page.locator("zk=@textbox").first(); // "3. focus here and change value"
	await textbox.click({ position: { x: 5, y: 5 } });
	await textbox.pressSequentially("12");

	await page.locator("zk=@button").click();
	await expect(testLabel).not.toBeEmpty(); // the click's change has arrived

	await expect(testLabel).not.toHaveText("3. focus here and change value");
});
