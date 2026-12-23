import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3660Test.scala.
test("B85-ZK-3660", async ({ page }) => {
	await runZTL();
	const runFittingTest = async (header: Locator, body: Locator) => {
		// x 4 px in from the right edge, the middle of the header's 8 px sizer
		const clickPosition = (await measure(header, "outerWidth")) - 4;
		// y 1, the header's top row: Firefox floors the point, which at y 0 can fall on the grid's border above.
		await header.dblclick({ position: { x: clickPosition, y: 1 } });

		await body.click();
		await expect(body).toHaveText("SHORT"); // the click's change has arrived

		const newClickPosition = (await measure(header, "outerWidth")) - 4;
		await header.dblclick({ position: { x: newClickPosition, y: 1 } });
	};

	// the Grid's "aaa" column and the cell under it
	await runFittingTest(page.locator("zk=.z-column").first(), page.locator("zk=.z-row-inner").first());
	// the Listbox's "aaa" header and the cell under it
	await runFittingTest(page.locator("zk=.z-listheader").first(), page.locator("zk=.z-listcell").first());
	// the Tree's "aaa" column and the cell under it
	await runFittingTest(page.locator("zk=.z-treecol").first(), page.locator("zk=.z-treecell").first());
});
