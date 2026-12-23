import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1984643Test.scala.
ignoreBrowsers("ios,android");
test("B30-1984643", async ({ page }) => {
	await runZTL();
	const select = page.locator("zk=@select");
	// no click first: on Windows and Linux the click opens the option list, and the Enter below would go to that list instead of the page
	await select.selectOption({ label: "item 1" });

	await select.press("Enter");

	// Verify that the listbox is not visible
	await expect(select, "The Listbox should be invisible").toBeHidden();
});
