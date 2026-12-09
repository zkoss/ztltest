import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_TemplateGrid3Test.scala.
test("Z60-TemplateGrid3", async ({ page }) => {
	await runZTL(`<include src="bind/databinding/collection/collection-template-grid.zul"/>`);
	const outerbox = page.locator("zk=$outergrid");
	const rows = outerbox.locator("zk=@rows").first(); // the outer grid's rows
	const outerrows = firstChild(rows);
	const checkRows = async (itemLabel: string[]) => {
		let outerrow = outerrows;
		for (let i = 0; i < itemLabel.length; i++) {
			const outerl = itemLabel[i];
			let rowkid = firstChild(outerrow);
			await expect(rowkid).toHaveText(String(i)); // verify the index on label
			rowkid = nextSibling(rowkid);
			await expect(rowkid).toHaveText(outerl); // verify the label on label
			// verify template
			rowkid = lastChild(outerrow);
			const label = rowkid.locator("zk=@label"); // index button
			if (outerl === "A" || i === 2) {
				await expect(label).toHaveText("Model1");
			} else {
				await expect(label).toHaveText("Model2");
			}
			outerrow = nextSibling(outerrow);
		}
	};

	await expect(nChildren(rows)).toBe(4);
	await checkRows(["A", "B", "C", "D"]);
	// ===========================================
	await page.locator("zk=.z-button:contains(change1)").click();
	await expect(nextSibling(firstChild(outerrows))).toHaveText("X"); // row 0's new name has arrived
	await expect(nChildren(rows)).toBe(4);
	await checkRows(["X", "A", "C", "D"]);
	// ===========================================
	await page.locator("zk=.z-button:contains(change2)").click();
	await expect(nextSibling(firstChild(outerrows))).toHaveText("A"); // row 0's new name has arrived
	await expect(nChildren(rows)).toBe(4);
	await checkRows(["A", "B", "C", "D"]);
});
