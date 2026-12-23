import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2960Test.scala.
test("B70-ZK-2960", async ({ page }) => {
	await runZTL();
	await windowResizeTo(page.viewportSize()!.width, 800);
	const combobox = page.locator("zk=.z-combobox").nth(8); // the fifth row's "combobox (immediate)"
	await combobox.locator("zk=.z-combobox-button").click();
	const comboboxPopup = page.locator("zk=.z-combobox-popup").first(); // the first Combobox's popup
	const comboboxInput = combobox.locator("zk=.z-combobox-input");
	await expect
		.poll(async () => (await measure(comboboxPopup, "offsetTop")) < (await measure(comboboxInput, "offsetTop")))
		.toBe(true);
});
