import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_CollectionIndexGrid1Test.scala.
test("Z60-CollectionIndexGrid1", async ({ page }) => {
	await runZTL(`<include src="/bind/databinding/collection/collection-index-grid.zul"/>`);
	const outerbox = page.locator("zk=$outergrid");
	const outerrows = outerbox.locator("zk=@rows").first(); // the outer grid's rows
	const itemLabel = ["A", "B", "C", "D"];
	await expect(nChildren(outerrows)).toBe(4);
	let outerrow = firstChild(outerrows);
	for (let i = 0; i < itemLabel.length; i++) {
		const outerl = itemLabel[i];
		let rowkid = firstChild(outerrow);
		await expect(rowkid).toHaveText(String(i)); // verify the index on label
		rowkid = nextSibling(rowkid);
		await expect(rowkid).toHaveText(outerl); // verify the label on label
		const innergrid = nextSibling(rowkid);
		await expect(innergrid).toHaveCount(1);
		const innerrows = innergrid.locator("zk=@row");
		await expect(innerrows).toHaveCount(2);
		let innerrow = innerrows.first();
		for (let j = 0; j <= 1; j++) {
			rowkid = firstChild(innerrow);
			await expect(rowkid).toHaveText(String(j));
			rowkid = nextSibling(rowkid);
			await expect(rowkid).toHaveText(String(i));
			const innerl = itemLabel[i] + " " + j;
			rowkid = nextSibling(rowkid);
			await expect(rowkid).toHaveText(innerl);
			innerrow = innerrows.locator("xpath=following-sibling::*[1]");
		}
		rowkid = lastChild(outerrow);
		await rowkid.locator("zk=@button").first().click(); // index button
		await expect(page.locator("zk=$msg")).toHaveText("item index " + i);
		outerrow = nextSibling(outerrow);
	}
});
