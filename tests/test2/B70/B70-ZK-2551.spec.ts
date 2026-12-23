import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2551Test.scala.
test("B70-ZK-2551", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=@listbox");
	const body = listbox.locator("zkn=body"); // its scrolling area
	await body.hover();
	await page.mouse.wheel(10000, 0); // to the far right
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it

	await page.locator("zk=@button").click();
	await expect(listbox).toContainText("replaced"); // the click's change has arrived
	await expect(body).not.toHaveJSProperty("scrollLeft", 0);
});
