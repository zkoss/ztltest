import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2709_1Test.scala.
test("B70-ZK-2709-1", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=input");
	await page.locator("zk=@div").click({ position: { x: 50, y: 30 } });
	await expect(input).toBeVisible(); // the popup has opened
	await input.pressSequentially("selenium is really suck!!!!!!");
	await blurField(input);
	await expect(getZKLog()).toContain("it works");
});
