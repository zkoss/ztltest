import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_TemplateListbox3Test.scala.
test("Z60-TemplateListbox3", async ({ page }) => {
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
			if (outerl === "A" || i === 2) {
				await expect(cell).toHaveText("Model1");
			} else {
				await expect(cell).toHaveText("Model2");
			}
		}
	};

	const itemLabel = ["A", "B", "C", "D"];
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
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
	// ==============================================
	await page.locator("zk=.z-button:contains(change1)").click();
	await expect(nextSibling(firstChild(nextSibling(outeritems)))).toHaveText("X"); // item 0's new name has arrived
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
	await checkItems(["X", "A", "C", "D"]);
	// ==============================================
	await page.locator("zk=.z-button:contains(change2)").click();
	await expect(nextSibling(firstChild(nextSibling(outeritems)))).toHaveText("A"); // item 0's new name has arrived
	await expect(nChildren(outerbox)).toBe(5); // 4 items and the header
	await checkItems(["A", "B", "C", "D"]);
});
