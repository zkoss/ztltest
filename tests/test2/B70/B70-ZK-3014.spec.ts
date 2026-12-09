import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_3014Test.scala.
test("B70-ZK-3014", async ({ page }) => {
	await runZTL();
	const bandboxButton = page.locator("zk=.z-bandbox-button");
	await bandboxButton.click();
	await waitResponse(); // the slide leaves no mark when it ends, and ZK ignores a click on the button until then

	await bandboxButton.click();
	await page.locator("zk=.z-button:contains(change model)").click();

	await bandboxButton.click();
	await waitResponse(); // the check below must see the listbox once the popup has finished sliding down

	await expect(measure(page.locator("zk=.z-listbox"), "width")).toBeGreaterThan(2);
});
