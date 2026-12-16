import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2640Test.scala.
ignoreBrowsers("ios,android", "ZK's touch version scrolls with its own scroller and draws no .z-scrollbar");
test("B70-ZK-2640", async ({ page }) => {
	await runZTL();
	let textbox = page.locator("zk=.z-listbox .z-textbox");
	await textbox.first().pressSequentially("a");
	await blurField(textbox.first());
	for (let i = 0; i <= 10; i++) {
		await textbox.nth(i).press("Tab");
	}
	await expect(page.locator("zk=.z-listbox .z-scrollbar")).not.toHaveCSS("left", "0px");

	textbox = page.locator("zk=.z-grid .z-textbox");
	await textbox.first().pressSequentially("a");
	await blurField(textbox.first());
	for (let i = 0; i <= 10; i++) {
		await textbox.nth(i).press("Tab");
	}
	await expect(page.locator("zk=.z-grid .z-scrollbar")).not.toHaveCSS("left", "0px");

	textbox = page.locator("zk=.z-tree .z-textbox");
	await textbox.first().pressSequentially("a");
	await blurField(textbox.first());
	for (let i = 0; i <= 10; i++) {
		await textbox.nth(i).press("Tab");
	}
	await expect(page.locator("zk=.z-tree .z-scrollbar")).not.toHaveCSS("left", "0px");
});
