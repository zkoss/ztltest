import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2129Test.scala.
test("B70-ZK-2129", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=.z-tree");
	const body = tree.locator("zkn=body"); // its scrolling area
	const h = await measure(tree, "height");
	await nativeFrozenScroll(tree, 200);
	await expect(body).not.toHaveJSProperty("scrollLeft", 0); // the scroll has finished
	await expect(measure(tree, "height"), "height of the tree won't be changed").toBe(h);
});
