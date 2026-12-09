import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3608Test.scala.
test("B85-ZK-3608", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-nav-content").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the scroll below needs its full height

	// the West's body: overflow hidden, so no wheel scrolls it
	await page.locator("zk=.z-west-body").evaluate((n, y) => {
		n.scrollTop = y;
	}, 1914);

	const lastItem = page.locator("zk=.z-navitem:last-of-type"); // the nav's last item, "Click me in IE …"

	await lastItem.click();

	await expect(lastItem).toHaveAttribute("class", "z-navitem z-navitem-selected");

	await page.locator("zk=.z-hlayout-inner > button").click(); // the message box's OK button

	await page.locator("zk=.z-menu").first().click(); // "First Menu"
});
