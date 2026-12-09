import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075808Test.scala.
test("B35-2075808", async ({ page }) => {
	await runZTL();
	const cLef = page.locator("zk=$cLef");
	const cMid = page.locator("zk=$cMid");
	const cRig = page.locator("zk=$cRig");
	const cLay = page.locator("zk=$cLay");

	// Record size proportions of the panels
	const pLefWd = await measure(cLef, "width");
	const pMidWd = await measure(cMid, "width");
	const pRigWd = await measure(cRig, "width");
	const pLayWd = await measure(cLay, "width");

	// Click on first button
	await page.locator("zk=$modify").click();
	await expect(measure(cLef, "width")).not.toBe(pLefWd); // the click's change has arrived

	// Click on second button
	await page.locator("zk=$remove").click();

	// Record new size proportions of the panels
	// Verify that the new proportions are equals than previously
	await expect(measure(cLef, "width")).toBe(pLefWd);
	await expect(measure(cMid, "width")).toBe(pMidWd);
	await expect(measure(cRig, "width")).toBe(pRigWd);
	await expect(measure(cLay, "width")).toBe(pLayWd);
});
