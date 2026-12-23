import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_CollectionIndexListbox1Test.scala.
test("Z60-CollectionIndexListbox1", async ({ page }) => {
	await runZTL(`<include src="/bind/databinding/collection/collection-index-listbox.zul"/>`);
	const outerbox = page.locator("zk=$outerbox");
	let outeritem = firstChild(outerbox); // header should be skipped
	const itemLabel = ["A", "B", "C", "D"];
	await expect(nChildren(outerbox)).toBe(5); // skip header: 4 items and the header
	for (let i = 0; i < itemLabel.length; i++) {
		outeritem = nextSibling(outeritem);
		const outerl = itemLabel[i];
		let cell = firstChild(outeritem);
		await expect(cell).toHaveText(String(i)); // verify the index
		cell = nextSibling(cell);
		await expect(cell).toHaveText(outerl); // verify the label
		const innerbox = outeritem.locator("zk=@listbox");
		await expect(innerbox).toHaveCount(1);
		const inneritems = innerbox.locator("zk=@listitem");
		await expect(inneritems).toHaveCount(2);
		let inneritem = inneritems.first();
		for (let j = 0; j <= 1; j++) {
			cell = firstChild(inneritem);
			await expect(cell).toHaveText(String(j));
			cell = nextSibling(cell);
			await expect(cell).toHaveText(String(i));
			const innerl = itemLabel[i] + " " + j;
			cell = nextSibling(cell);
			await expect(cell).toHaveText(innerl);
			inneritem = inneritem.locator("xpath=following-sibling::*[1]");
		}
		cell = lastChild(outeritem);
		await cell.locator("zk=@button").first().click(); // index button
		await expect(page.locator("zk=$msg")).toHaveText("item index " + i);
	}
});
