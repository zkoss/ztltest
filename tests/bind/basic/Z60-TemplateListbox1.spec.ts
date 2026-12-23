import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_TemplateListbox1Test.scala.
test("Z60-TemplateListbox1", async ({ page }) => {
	await runZTL(`<include src="bind/databinding/collection/collection-template-listbox.zul"/>`);
	const outerbox = page.locator("zk=$outerbox");
	let outeritems = firstChild(outerbox); // include header
	outeritems = nextSibling(outeritems); // don't care header
	const itemLabel = ["A", "B", "C", "D"];
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
	let outeritem = outeritems;
	for (let i = 0; i < itemLabel.length; i++) {
		const outerl = itemLabel[i];
		let cell = firstChild(outeritem);
		await expect(cell).toHaveText(String(i)); // verify the index
		cell = nextSibling(cell);
		await expect(cell).toHaveText(outerl); // verify the label
		const innerbox = outeritem.locator("zk=@listbox");
		await expect(innerbox).toHaveCount(1);
		const inneritems = innerbox.locator("zk=@listitem");
		await expect(inneritems).toHaveCount(2);
		for (let j = 0; j <= 1; j++) {
			const inneritem = inneritems.nth(j);
			cell = firstChild(inneritem);
			await expect(cell).toHaveText(String(j));
			cell = nextSibling(cell);
			await expect(cell).toHaveText(String(i));
			const innerl = itemLabel[i] + " " + j;
			cell = nextSibling(cell);
			await expect(cell).toHaveText(innerl);
		}
		cell = previousSibling(lastChild(outeritem));
		await cell.locator("zk=@button").first().click(); // index button
		await expect(page.locator("zk=$msg")).toHaveText("item index " + i);
		// verify template
		cell = lastChild(outeritem);
		if (i === 0 || i === 2) {
			await expect(cell).toHaveText("Model1");
		} else {
			await expect(cell).toHaveText("Model2");
		}
		outeritem = nextSibling(outeritem);
	}
});
