import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_587Test.scala.
ignoreBrowsers("chrome,ff,safari");
test("B50-ZK-587", async ({ page }) => {
	await runZTL();
	await verScroll(page.locator("zk=.z-listbox-body"), 110);
	await expect(page.locator("zk=.z-listcell:contains(Option 249999)")).toHaveCount(1);
});
