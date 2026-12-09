import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1540Test.scala.
test("B65-ZK-1540", async ({ page }) => {
	await runZTL();
	await expect(
		page.locator("zk=.z-datebox"),
		"Should see a blue shadow surrounding the datebox completely.",
	).toHaveCSS("box-shadow", "rgb(0, 165, 225) 0px 0px 6px 0px");
});
