import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3784Test.scala.
test("B85-ZK-3784", async ({ page }) => {
	await runZTL();
	const btns = page.locator("zk=@button");
	const paging = page.locator("zk=@paging:eq(0)"); // the Paging the buttons resize
	const pagingInfo = paging.locator("zk=.z-paging-info");
	await btns.nth(2).click(); // "width: 100px"
	await expect(paging).toHaveCSS("width", "100px"); // the click's change has arrived
	await expect(pagingInfo, "Paging detail should be hidden").toHaveCSS("visibility", "hidden");

	await btns.nth(4).click(); // "width: 400px"
	await expect(pagingInfo, "Paging detail should be visible").toHaveCSS("visibility", "visible");
});
