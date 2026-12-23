import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_GridModelTest.scala.
test("Z60-GridModel", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/gridmodel.zul"/>`);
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
			const innergrid = nextSibling(rowkid);
			await expect(innergrid).toHaveCount(1);
			const innerrows = innergrid.locator("zk=@row");
			await expect(innerrows).toHaveCount(2);

			for (let j = 0; j <= 1; j++) {
				const innerrow = innerrows.nth(j);
				rowkid = firstChild(innerrow);
				await expect(rowkid).toHaveText(String(j));
				rowkid = nextSibling(rowkid);
				await expect(rowkid).toHaveText(String(i));
				const innerl = itemLabel[i] + " " + j;
				rowkid = nextSibling(rowkid);
				await expect(rowkid).toHaveText(innerl);
			}
			rowkid = lastChild(outerrow);
			await rowkid.locator("zk=@button").first().click(); // index button
			await expect(page.locator("zk=$msg")).toHaveText("item index " + i);
			outerrow = nextSibling(outerrow);
		}
	};

	// =================================delete 2rd row
	let outeritem = nextSibling(outerrows);
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	await expect(nChildren(rows)).toBe(3);
	await checkRows(["A", "C", "D"]);
	// =================================add after row
	outeritem = nextSibling(outerrows);
	await outeritem.locator("zk=@button").nth(2).click(); // add after 2nd row
	await expect(nChildren(rows)).toBe(4);
	await checkRows(["A", "C", "C1", "D"]);
	// =================================add before row
	outeritem = nextSibling(nextSibling(outerrows));
	await outeritem.locator("zk=@button").nth(3).click(); // add before 3nd row
	await expect(nChildren(rows)).toBe(5);
	await checkRows(["A", "C", "C12", "C1", "D"]);
});
