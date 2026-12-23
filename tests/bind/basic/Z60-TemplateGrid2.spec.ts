import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_TemplateGrid2Test.scala.
test("Z60-TemplateGrid2", async ({ page }) => {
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

	// =================================delete 2rd row
	let outeritem = nextSibling(outerrows); // 1
	await outeritem.locator("zk=@button").nth(1).click(); // click the delete button on 2nd row
	const itemLabel = ["A", "C", "D"];
	await expect(nChildren(rows)).toBe(3);
	let outerrow = outerrows;
	for (let i = 0; i < itemLabel.length; i++) {
		const outerl = itemLabel[i];
		let rowkid = firstChild(outerrow);
		await expect(rowkid).toHaveText(String(i)); // verify the index on label
		rowkid = nextSibling(rowkid);
		await expect(rowkid).toHaveText(outerl); // verify the label on label
		// verify inner index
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
		rowkid = previousSibling(lastChild(outerrow));
		await rowkid.locator("zk=@button").first().click(); // index button
		await expect(page.locator("zk=$msg")).toHaveText("item index " + i);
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
	// =================================add after row
	outeritem = nextSibling(outerrows); // 1
	await outeritem.locator("zk=@button").nth(2).click(); // add after 2nd row
	await expect(nChildren(rows)).toBe(4);
	await checkRows(["A", "C", "C1", "D"]);
	// =================================add after row
	outeritem = nextSibling(nextSibling(outerrows)); // 2
	await outeritem.locator("zk=@button").nth(3).click(); // add after 2nd row
	await expect(nChildren(rows)).toBe(5);
	await checkRows(["A", "C", "C12", "C1", "D"]);
});
