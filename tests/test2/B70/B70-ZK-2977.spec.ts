import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2977Test.scala.
test("B70-ZK-2977", async ({ page }) => {
	await runZTL();
	const combobox = page.locator("zk=.z-combobox").nth(1);
	const comboboxButton = page.locator("zk=.z-combobox-button").nth(1);
	const comboboxHeight = await measure(combobox, "height");
	const comboboxBottom = (await measure(combobox, "offsetTop")) + comboboxHeight;
	const html = page.locator("html"); // the page's scrolling element
	// no further than the page's end: after a wheel past it, Chrome's rubber band pulls the next wheel's scroll back
	const top = Math.min(1005, (await prop(html, "scrollHeight")) - (await prop(html, "clientHeight")));
	await page.mouse.wheel(0, top);
	await page.mouse.wheel(0, -comboboxHeight);
	await expect(measure(html, "scrollTop")).toBe(top - comboboxHeight); // the scroll has finished
	await comboboxButton.click();
	await waitResponse(); // the popup's slide-down leaves no mark when it ends, and the scroll below must come after it
	await page.mouse.wheel(0, comboboxHeight);
	await expect(measure(html, "scrollTop")).toBe(top); // the scroll has finished
	const pp = page.locator("zk=.z-combobox-popup"); // the open popup: one that hasn't opened has no element
	await expect.poll(async () => (await measure(pp, "offsetTop")) >= comboboxBottom).toBe(true);
});
