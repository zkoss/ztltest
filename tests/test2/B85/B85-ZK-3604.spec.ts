import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3604Test.scala.
test("B85-ZK-3604", async ({ page }) => {
	await runZTL();
	const toggleBtn = page.locator("zk=.z-button").first();
	const listhead = page.locator("zk=.z-listheader:eq(0)"); // "aaa (hide me)"
	const listcell = page.locator("zk=.z-listitem .z-listcell:first-child:eq(0)"); // "aaaaaaaa1"
	const groupListcell = page.locator("zk=.z-listitem .z-listcell:first-child:eq(1)"); // "aaaaaaaa2", in Group 2
	const wListhead = await measure(listhead, "width");
	const wListcell = await measure(listcell, "width");
	const wGroupListcell = await measure(groupListcell, "width");

	await toggleBtn.click();
	await expect(measure(listhead, "width")).toBe(0);
	await expect(measure(listcell, "width")).toBe(0);
	await expect(measure(groupListcell, "width")).toBe(0);
	await expect(page.locator("zk=.z-listgroup.z-listgroup-open")).toHaveCount(0);

	await toggleBtn.click();
	await expect(measure(listhead, "width")).toBe(wListhead);
	await expect(measure(listcell, "width")).toBe(wListcell);
	await expect(measure(groupListcell, "width")).toBe(wGroupListcell);
	await expect(page.locator("zk=.z-listgroup.z-listgroup-open")).toHaveCount(0);
});
