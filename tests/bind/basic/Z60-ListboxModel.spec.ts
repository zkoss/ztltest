import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ListboxModelTest.scala.
test("Z60-ListboxModel", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/listboxmodel.zul" />`);
	const outerbox = page.locator("zk=$outerbox");
	let outeritems = firstChild(outerbox); // include header
	outeritems = nextSibling(outeritems); // don't care header
	const msg = page.locator("zk=$msg");
	const checkItems = async (itemLabel: string[]) => {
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
			cell = lastChild(outeritem);
			await cell.locator("zk=@button").first().click(); // index button
			await expect(msg).toHaveText("item index " + i);
			outeritem = nextSibling(outeritem);
		}
	};

	// =================================delete 2rd row
	await nextSibling(outeritems).locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	await expect(nChildren(outerbox)).toBe(4); // 3 items and the header
	await checkItems(["A", "C", "D"]);
	// ===============================add after row
	await nextSibling(outeritems).locator("zk=@button").nth(2).click(); // click the add after button on 2nd row
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
	await checkItems(["A", "C", "C1", "D"]);
	// ===============================add add before row
	// click the add before button on 2nd row
	await nextSibling(nextSibling(outeritems)).locator("zk=@button").nth(3).click();
	await expect(nChildren(outerbox)).toBe(6); // 5 items and the header
	await checkItems(["A", "C", "C12", "C1", "D"]);
});
