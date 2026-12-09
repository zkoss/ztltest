import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2003Test.scala.
test("B70-ZK-2003", async ({ page }) => {
	await runZTL();
	const split = page.locator("zk=.z-north").locator("zkn=split"); // the north region's splitter
	for (const comp of ["combobox", "bandbox"]) {
		const wgt = page.locator(`zk=.z-${comp}`);
		const wgtpp = wgt.locator("zkn=pp"); // its popup
		await wgt.locator("zkn=btn").click(); // its drop-down button
		await waitResponse(); // the slide-down leaves no mark when it ends, and a press during it can't close it
		await expect(wgtpp, `the ${comp} popup will show up`).toBeVisible();
		// pressed right of the combobox's popup, which covers the splitter's left end
		await dragdropTo(split, { x: 400, y: 2 }, { x: 400, y: 4 });
		await waitResponse(); // for ios's slow response time (waitResponse is not enough)

		await expect(wgtpp, `the ${comp} popup must be hidden`).toBeHidden();
	}
});
