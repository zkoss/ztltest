import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2096Test.scala.
test("B70-ZK-2096", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=.z-button");
	for (let n = 1; n <= 5; n++) {
		await btn.click();
	}
	await waitResponse(); // the check below must see the replies
	await expect(
		page.locator("zk=[id$=hdfaker-bar] + [id$=hdfaker]"),
		"the z-treecols-bar should not be in front of treecol",
	).toHaveCount(0);
});
