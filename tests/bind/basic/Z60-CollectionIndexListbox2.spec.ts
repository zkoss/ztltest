import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_CollectionIndexListbox2Test.scala.
test("Z60-CollectionIndexListbox2", async ({ page }) => {
	await runZTL(`<include src="/bind/databinding/collection/collection-index-listbox.zul"/>`);
	const outerbox = page.locator("zk=$outerbox");
	const checkItems = async (itemLabel: string[]) => {
		let outeritem = firstChild(outerbox); // header will be skipped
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
	};

	// =================================delete 2rd row
	let outeritem = nextSibling(firstChild(outerbox)); // skip header
	outeritem = nextSibling(outeritem); // 2nd row
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	await expect(nChildren(outerbox)).toBe(4); // don't care header: 3 items and the header
	await checkItems(["A", "C", "D"]);
	// ===============================add after row
	outeritem = nextSibling(firstChild(outerbox)); // skip header
	outeritem = nextSibling(outeritem); // 2nd row
	await outeritem.locator("zk=@button").nth(2).click(); // click the add after button on 2nd row
	await expect(nChildren(outerbox)).toBe(5); // don't care header: 4 items and the header
	await checkItems(["A", "C", "C1", "D"]);
	// ===============================add add before row
	outeritem = nextSibling(firstChild(outerbox)); // skip header
	outeritem = nextSibling(outeritem);
	outeritem = nextSibling(outeritem); // 3nd row
	await outeritem.locator("zk=@button").nth(3).click(); // click the add after button on 2nd row
	await expect(nChildren(outerbox)).toBe(6); // don't care header: 5 items and the header
	await checkItems(["A", "C", "C12", "C1", "D"]);
});
