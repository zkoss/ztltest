import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2871627Test.scala.
test("B50-2871627", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript src="/test2/B50-2871627.zs"/>
			Click <button label="hi" onClick="sayhi()"/> and you shall see
			a message box.
		</zk>`,
	);
	await page.locator("zk=@button").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("Hi, Bug Free");
});
