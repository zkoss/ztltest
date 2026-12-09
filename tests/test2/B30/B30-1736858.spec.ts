import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1736858Test.scala.
test("B30-1736858", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=@button");
	await button.click(); // here there doesn't exsit anything in zk session
	await expect(page.locator("zk=$info")).not.toBeEmpty(); // the click's change has arrived
	await button.click(); // here will be a timeout
	await expect(page.locator("zk=:contains(The resource you request is no longer available)").first()).toBeAttached();
});
