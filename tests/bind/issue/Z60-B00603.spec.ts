import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_B00603Test.scala.
test("Z60-B00603", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/B00603.zul" />`);
	const outerbox = page.locator("zk=$outsidebox");
	await expect(nChildren(outerbox)).toBe(4); // include header
	const itemLabel = ["A", "B", "C"];
	const optionLabel = ["A", "B"];
	let outeritem = firstChild(outerbox); // will skip header
	for (let i = 0; i <= 2; i++) {
		outeritem = nextSibling(outeritem);
		const outerl = itemLabel[i];
		let cell = firstChild(outeritem);
		await expect(cell).toHaveText(outerl);
		const innerbox = outeritem.locator("zk=@listbox");
		await expect(innerbox).toHaveCount(1);
		const inneritems = innerbox.locator("zk=@listitem");
		await expect(inneritems).toHaveCount(2);
		let inneritem = inneritems.first();
		for (let j = 0; j <= 1; j++) {
			const innerl = optionLabel[j];
			cell = firstChild(inneritem);
			await expect(cell).toHaveText(outerl + " " + innerl);
			cell = nextSibling(cell);
			await expect(cell).toHaveText(outerl + " " + innerl + innerl);
			inneritem = inneritem.locator("xpath=following-sibling::*[1]");
		}
	}
});
