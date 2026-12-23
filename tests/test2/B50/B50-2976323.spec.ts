import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2976323Test.scala.
test("B50-2976323", async ({ page }) => {
	await runZTL();
	const one = page.locator("zk=$one");
	const two = page.locator("zk=$two");
	const mb = page.locator("zk=$mb");
	const parent = two.locator("xpath=..");
	// 3 px inside each left edge: at 0 a pointer can press the item or the menubar on its left
	const at = { sourcePosition: { x: 3, y: 10 }, targetPosition: { x: 3, y: 10 } };
	await two.dragTo(one, at);
	await expect(attr(firstChild(mb), "id")).toBe("two");
	await expectEqual(prop(parent, "firstChild.id"), prop(two, "id"));
	await one.dragTo(two, at);
	await expect(attr(firstChild(mb), "id")).toBe("one");
	await expectEqual(prop(parent, "firstChild.nextSibling.id"), prop(two, "id"));
});
