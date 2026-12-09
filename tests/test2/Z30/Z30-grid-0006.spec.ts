import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0006Test.scala.
test("Z30-grid-0006", async ({ page }) => {
	await runZTL();
	const col = page.locator("zk=$col");
	await expectEqualWithin(measure(col, "outerWidth"), 125, 5);

	await page.locator("zk=$btnWid").click();
	await expect(measure(col, "outerWidth")).not.toBe(125);
	await expect(measure(col, "outerWidth")).toBe(200);

	await col.click({ position: { x: 2, y: 2 } });

	const verifyRowContent = async (expected: string[]) => {
		const rows = page.locator("zk=@row");
		for (let index = 0; index < expected.length; index++) {
			const row = rows.nth(index);
			await expect(row.locator("zk=.z-label").first()).toHaveText(expected[index]);
		}
	};

	await verifyRowContent(["A31", "Apple", "Lemon", "Orange", "Tomato"]);

	await page.locator("zk=$addRow").click();
	await expect(page.locator("zk=@row")).toHaveCount(6); // the click's change has arrived
	await verifyRowContent(["A31", "Apple", "Lemon", "Orange", "Tomato", "A31"]);

	await page.locator("zk=$insRow").click();
	await verifyRowContent(["Ins1", "A31", "Apple", "Lemon", "Orange", "Tomato", "A31"]);

	await col.click({ position: { x: 2, y: 2 } });
	await verifyRowContent(["Tomato", "Orange", "Lemon", "Ins1", "Apple", "A31", "A31"]);

	await col.click({ position: { x: 2, y: 2 } });

	await verifyRowContent(["A31", "A31", "Apple", "Ins1", "Lemon", "Orange", "Tomato"]);
});
