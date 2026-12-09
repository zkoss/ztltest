import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2418Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2418", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=@listbox");
	const a = listbox.locator("zkn=a"); // button can be focused and sendKey
	const horEmbed = listbox.locator("zkn=hor-embed"); // its collapsed horizontal scrollbar
	await horEmbed.hover({ force: true }); // the bar it shows covers it
	await horScroll(listbox.locator("zkn=hor"), 100); // its horizontal scrollbar
	// Although not selected the first item in Safari, the test case is still valid
	await listbox.click();
	await a.focus();
	await a.press("ArrowDown");
	await waitResponse(); // the check below must see the key's scroll and its reply
	await expect(horEmbed).not.toHaveCSS("left", "0px");
});
