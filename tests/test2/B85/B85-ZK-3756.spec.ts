import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3756Test.scala.
test("B85-ZK-3756", async ({ page }) => {
	await runZTL();
	const includes = page.locator("zk=@include");
	await expect(includes).toContainText(["included"]);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$inc")).toContainText("included"); // the first Include's content has arrived
	await expect(includes).toHaveCount(2);
	const secondInclude = page.locator("zk=@include:eq(1)"); // the Include with its src from the start
	await expect(secondInclude).toContainText("included");
});
