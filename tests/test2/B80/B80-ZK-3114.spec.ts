import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3114Test.scala.
test("B80-ZK-3114", async ({ page }) => {
	await runZTL();
	const chosenbox = page.locator("zk=@chosenbox");
	// its input: the box's centre can be a chosen item's remove button
	const inp = chosenbox.locator("zkn=inp");
	const options = page.locator("zk=.z-chosenbox-option:visible");
	// dropdown chosenbox options
	await inp.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// chose "DD"
	await options.nth(3).click();
	// dropdown chosenbox options
	await inp.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// chose "BB"
	await options.nth(1).click();
	// dropdown chosenbox options
	await inp.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	// chose "EE"
	await options.nth(2).click();
	// should exist 3 selected options "DD" "BB" "EE"
	const chbitem = page.locator("zk=.z-chosenbox > .z-chosenbox-item");
	await expect(chbitem).toHaveCount(3);
	// click "replace" button
	await page.locator("zk=@button").click();
	// shouldn't have any selected options
	await expect(chbitem).toHaveCount(0);
});
