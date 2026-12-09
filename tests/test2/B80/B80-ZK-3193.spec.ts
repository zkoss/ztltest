import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3193Test.scala.
test("B80-ZK-3193", async ({ page }) => {
	await runZTL();
	const bandbox = page.locator("zk=@bandbox");
	await bandbox.locator("zk=.z-bandbox-button").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the listbox's size and click need it done
	const listbox = page.locator("zk=@listbox");
	const width = await measure(listbox, "width");
	const height = await measure(listbox, "height");
	await listbox.click({ position: { x: width - 5, y: height - 5 } });
	await page.locator("body").click();
	await waitResponse(); // the check below must see the reply
	await expect(getZKLog()).toBe("");
});
