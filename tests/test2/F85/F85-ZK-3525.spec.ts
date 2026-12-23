import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3525Test.scala.
ignoreBrowsers("ios,android");
test("F85-ZK-3525", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=@button");
	await button.click();

	await nativeFrozenScroll(page.locator("zk=@grid").first(), 0); // the top grid
	await waitResponse(); // the click below must reach the server after the grid's new start
	await button.click();

	await expect(getZKLog()).toBe("1\n0");
});
