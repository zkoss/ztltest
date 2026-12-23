import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_CollectionIndexCombobox1Test.scala.
test("Z60-CollectionIndexCombobox1", async ({ page }) => {
	await runZTL(`<include src="/bind/databinding/collection/collection-index-combobox.zul"/>`);
	const outerbox = page.locator("zk=$outergrid");
	const outerrows = outerbox.locator("zk=@rows").locator(":scope > *");
	const itemLabel = ["A", "B", "C", "D"];
	await expect(outerrows).toHaveCount(4);
	for (let i = 0; i <= 3; i++) {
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
});
