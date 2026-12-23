import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3664Test.scala.
test("B85-ZK-3664", async ({ page }) => {
	await runZTL();
	const body = page.locator("body");
	const comboBtns = page.locator("zk=.z-combobox-button");
	const openPopup = page.locator("zk=.z-combobox-popup.z-combobox-open:eq(0)");
	await comboBtns.nth(0).click(); // the drop-down button in the Grid
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measure and click below need it done
	const width1 = await measure(openPopup, "width");
	await body.click();
	await expect(page.locator("zk=$titleCombobox").locator("zkn=pp")).toBeHidden(); // the Grid's popup has closed
	await comboBtns.nth(1).click(); // the drop-down button in the Listbox
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measure and click below need it done
	const width2 = await measure(openPopup, "width");
	await body.click();
	await expect(page.locator("zk=$titleCombobox2").locator("zkn=pp")).toBeHidden(); // the Listbox's popup has closed
	await comboBtns.nth(2).click(); // the drop-down button after "Title"
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measure below needs it done
	const width3 = await measure(openPopup, "width");
	await body.click();
	expect(width2, "Width should be the same.").toBe(width1);
	expect(width3, "Width should be the same.").toBe(width1);
});
