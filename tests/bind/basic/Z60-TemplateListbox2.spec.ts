import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_TemplateListbox2Test.scala.
test("Z60-TemplateListbox2", async ({ page }) => {
	await runZTL(`<include src="bind/databinding/collection/collection-template-listbox.zul"/>`);
	const outerbox = page.locator("zk=$outerbox");
	const outeritems = firstChild(outerbox); // include header
	const checkItems = async (itemLabel: string[]) => {
		let outeritem = outeritems;
		for (let i = 0; i < itemLabel.length; i++) {
			outeritem = nextSibling(outeritem);
			const outerl = itemLabel[i];
			let cell = firstChild(outeritem);
			await expect(cell).toHaveText(String(i)); // verify the index
			cell = nextSibling(cell);
			await expect(cell).toHaveText(outerl); // verify the label
			// verify template
			cell = lastChild(outeritem);
			if (i === 0 || i === 2) {
				await expect(cell).toHaveText("Model1");
			} else {
				await expect(cell).toHaveText("Model2");
			}
		}
	};

	// =================================delete 2rd row
	let outeritem = nextSibling(nextSibling(outeritems)); // header -> 0 -> 1
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	const itemLabel = ["A", "C", "D"];
	await expect(nChildren(outerbox)).toBe(4); // 3 items and the header
	outeritem = outeritems;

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
	}
	// ===============================add after row
	outeritem = nextSibling(nextSibling(outeritems)); // header -> 0 -> 1
	await outeritem.locator("zk=@button").nth(2).click(); // click the add after button on 2nd row
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
	await checkItems(["A", "C", "C1", "D"]);
	// ===============================add add before row
	outeritem = nextSibling(nextSibling(nextSibling(outeritems))); // header -> 0 -> 1 -> 2
	await outeritem.locator("zk=@button").nth(3).click(); // click the add before button on 2nd row
	await expect(nChildren(outerbox)).toBe(6); // 5 items and the header
	await checkItems(["A", "C", "C12", "C1", "D"]);
});
