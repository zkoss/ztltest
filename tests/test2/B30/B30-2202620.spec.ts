import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2202620Test.scala.
test("B30-2202620", async ({ page }) => {
	await runZTL(
		`<window>
			After click
			<button id="btn" label="start" onClick="org.zkoss.zktest.test2.B2202620.start(info)"/>
			You shall see only one message (Comet received) below
			<separator/>
			<div id="info" style="border: 1px solid blue"/>
		</window>`,
	);
	await page.locator("zk=$btn").click();
	// wait for comet push
	await expect(page.locator("zk=span.z-label:gt(1)")).toHaveCount(1);
	await expect(page.locator("zk=span.z-label:gt(1)")).toHaveText("Comet received");
	await expect(page.locator("zk=span.z-label:gt(2)")).toHaveCount(0);
});
