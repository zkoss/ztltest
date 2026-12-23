import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_CollectionIndexCombobox2Test.scala.
test("Z60-CollectionIndexCombobox2", async ({ page }) => {
	await runZTL(`<include src="/bind/databinding/collection/collection-index-combobox.zul" />`);
	const outerbox = page.locator("zk=$outergrid");
	const outerrows = outerbox.locator("zk=@rows").locator(":scope > *");
	const checkRows = async (itemLabel: string[]) => {
		for (let i = 0; i < itemLabel.length; i++) {
			const outerrow = outerrows.nth(i);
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
		}
	};

	// =================================delete 2rd row
	let outeritem = outerrows.nth(1);
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	await expect(outerrows).toHaveCount(3);
	await checkRows(["A", "C", "D"]);
	// =================================add after 2rd row
	outeritem = outerrows.nth(1);
	await outeritem.locator("zk=@button").nth(2).click(); // click the add after button on 2nd row
	await expect(outerrows).toHaveCount(4);
	await checkRows(["A", "C", "C1", "D"]);
	// =================================add before 2rd row
	outeritem = outerrows.nth(2);
	await outeritem.locator("zk=@button").nth(3).click(); // click the add before button on 2nd row
	await expect(outerrows).toHaveCount(5);
	await checkRows(["A", "C", "C12", "C1", "D"]);
});
