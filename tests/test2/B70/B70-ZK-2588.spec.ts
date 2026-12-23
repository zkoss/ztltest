import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2588Test.scala.
test("B70-ZK-2588", async ({ page }) => {
	await runZTL();
	const treecells = page.locator("zk=.z-treecell");
	const treeBody = page.locator("zk=@tree").locator("zkn=body"); // its scrolling area
	await treecells.nth(0).click();
	await treecells.last().click();
	let before = await measure(treeBody, "scrollTop");
	await treecells.last().click();
	await waitResponse(); // the check below must see the reply
	await expectEqualWithin(measure(treeBody, "scrollTop"), before, 1);

	const listcells = page.locator("zk=.z-listcell");
	const listBody = page.locator("zk=@listbox").locator("zkn=body"); // its scrolling area
	await listcells.nth(0).click();
	await listcells.last().click();
	before = await measure(listBody, "scrollTop");
	await listcells.last().click();
	await waitResponse(); // the check below must see the reply
	await expectEqualWithin(measure(listBody, "scrollTop"), before, 1);
});
