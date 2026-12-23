import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ComboboxModelTest.scala.
test("Z60-ComboboxModel", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/comboboxmodel.zul"/>`);
	const outerbox = page.locator("zk=$outergrid");
	const rows = outerbox.locator("zk=@rows");
	const outerrows = firstChild(rows);
	const checkRows = async (itemLabel: string[]) => {
		let outerrow = outerrows;
		for (let i = 0; i < itemLabel.length; i++) {
			const combobox = outerrow.locator("zk=@combobox");
			await evaluateWidget(combobox, (w) => w.open()); // to show popu first so we can find comboitem in zkmax
			const comboitems = combobox.locator("zkn=pp").locator("zk=@comboitem"); // the items in its popup
			await expect(comboitems).toHaveCount(2);
			for (let j = 0; j <= 1; j++) {
				const comboitem = comboitems.nth(j);
				await expect(attr(comboitem, "label")).toBe(itemLabel[i] + " " + j + "-" + j + "-" + i);
				await expect(attr(comboitem, "description")).toBe(itemLabel[i] + " " + j);
			}
			const btn = outerrow.locator("zk=@button").first(); // index button
			const msg = page.locator("zk=$msg");
			await btn.click();
			await expect(msg).toHaveText("item index " + i);
			outerrow = nextSibling(outerrow);
		}
	};

	// =================================delete 2rd row
	let outeritem = nextSibling(outerrows);
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	await expect(nChildren(rows)).toBe(3);
	await checkRows(["A", "C", "D"]);
	// =================================add after 2rd row
	outeritem = nextSibling(outerrows);
	await outeritem.locator("zk=@button").nth(2).click(); // click the add after button on 2nd row
	await expect(nChildren(rows)).toBe(4);
	await checkRows(["A", "C", "C1", "D"]);
	// =================================add before 2rd row
	outeritem = nextSibling(nextSibling(outerrows));
	await outeritem.locator("zk=@button").nth(3).click(); // click the add after button on 2nd row
	await expect(nChildren(rows)).toBe(5);
	await checkRows(["A", "C", "C12", "C1", "D"]);
});
