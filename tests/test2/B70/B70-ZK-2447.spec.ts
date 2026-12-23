import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2447Test.scala.
test("B70-ZK-2447", async ({ page }) => {
	await runZTL();
	const first = page.locator("zk=@listitem:eq(1)"); // "item 2"
	const last = page.locator("zk=@listitem").last(); // "item 3"
	const showBtn = page.locator("zk=.z-button:contains(Show)");
	const removeBtn = page.locator("zk=.z-button:contains(Remove)");
	await first.click();
	await last.click();
	await showBtn.click();
	await expect(page.locator("zk=.z-notification-content:last")).toHaveText("2");
	await removeBtn.click();
	await expect(page.locator("zk=@listitem")).toHaveCount(0); // the click's change has arrived
	await showBtn.click();
	await expect(page.locator("zk=.z-notification-content:last")).toHaveText("0");
});
