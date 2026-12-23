import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3835Test.scala.
test("F85-ZK-3835", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=@tree");
	const content = page.locator("zk=@tree .z-tree-body"); // the Tree's scrolling area
	const contentH1 = await measure(content, "scrollHeight");

	await page.locator("zk=.z-treerow:eq(0)").locator("zkn=open").click(); // the first row's open icon
	await waitResponse(); // the height below must see the reply
	const contentH2 = await measure(content, "scrollHeight");
	expect(contentH2 > contentH1, "When opened node, the height should be bigger").toBe(true);

	await content.hover();
	await page.mouse.wheel(0, contentH2);
	await waitResponse(); // the click below needs the rows its reply draws at the bottom
	await page.locator("zk=.z-treerow:last").locator("zkn=open").click(); // the last row's open icon
	await waitResponse(); // the height below must see the reply
	const contentH3 = await measure(content, "scrollHeight");
	expect(contentH3 > contentH2, "When opened node, the height should be bigger").toBe(true);

	await verScroll(tree, 0);
	await page.locator("zk=.z-treerow:eq(0)").locator("zkn=open").click(); // the first row's open icon
	await waitResponse(); // the height below must see the reply
	const contentH4 = await measure(content, "scrollHeight");
	expect(contentH4, "When closed node, the height should remain").toBe(contentH2);
});
