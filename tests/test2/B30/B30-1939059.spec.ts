import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1939059Test.scala.
test("B30-1939059", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<button label="Hi" onClick='alert("Hi")'/>
			<n:p>Click Hi and you shall see a message box (rather than JS error).</n:p>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator('zk=@window[title="ZK Test"]')).toBeVisible(); // ZK's alert has arrived
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
