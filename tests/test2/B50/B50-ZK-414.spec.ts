import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_414Test.scala.
test("B50-ZK-414", async ({ page }) => {
	await runZTL();
	const target = page.locator("zk=.z-treerow:contains(something):eq(1)"); // the closed "something"
	await target.scrollIntoViewIfNeeded();
	await target.locator("zkn=open").click(); // its open icon
	await waitResponse(); // the check below must see the reply
	const body = page.locator("zk=$groupTree").locator("zkn=body"); // its scrolling area
	await expect(measure(body, "scrollTop")).toBeGreaterThan(200);
});
