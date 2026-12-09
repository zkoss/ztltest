import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1452Test.scala.
test("B65-ZK-1452", async ({ page }) => {
	await runZTL();
	const col = page.locator("zk=$col");
	const sortIcon = col.locator("zkn=sort-icon"); // its sort arrow
	await col.click();
	await waitResponse(); // the next click must come after this sort's reply
	await col.click();
	await waitResponse(); // the next click must come after this sort's reply
	await col.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox"), "Should not see js error message").toHaveCount(0);
});
