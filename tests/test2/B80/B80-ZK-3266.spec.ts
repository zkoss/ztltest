import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3266Test.scala.
test("B80-ZK-3266", async ({ page }) => {
	await runZTL();
	const gd = page.locator("zk=@grid");
	const lt = page.locator("zk=@listbox");
	const gdParent = gd.locator("xpath=.."); // the red-bordered div around the Grid
	const ltParent = lt.locator("xpath=.."); // the red-bordered div around the Listbox
	const gdw = await measure(gd, "width");
	const gdh = await measure(gd, "height");
	const ltw = await measure(lt, "width");
	const lth = await measure(lt, "height");
	await expect(measure(gdParent, "width")).toBe(gdw + 2);
	await expect(measure(gdParent, "height")).toBe(gdh + 2);
	await expect(measure(ltParent, "width")).toBe(ltw + 2);
	await expect(measure(ltParent, "height")).toBe(lth + 2);
	await page.locator("zk=@button").click();
	await waitResponse(); // the checks below must see the Grid refitted
	await expect(measure(gd, "width")).toBe(gdw);
	await expect(measure(gd, "height")).toBe(gdh);
	await expect(measure(lt, "width")).toBe(ltw);
	await expect(measure(lt, "height")).toBe(lth);
});
