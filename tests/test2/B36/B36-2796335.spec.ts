import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2796335Test.scala.
test("B36-2796335", async ({ page }) => {
	await runZTL();
	const div1 = page.locator("zk=@div:eq(0)"); // the outer scrolling div
	const div2 = page.locator("zk=@div:eq(1)"); // the inner scrolling div
	const shownInBothDivs = async (label: Locator) => {
		const box = (await label.boundingBox())!;
		for (const div of [div1, div2]) {
			const top = (await div.boundingBox())!.y + (await prop(div, "clientTop"));
			const bottom = top + (await prop(div, "clientHeight"));
			if (box.y < top - 1 || box.y + box.height > bottom + 1) return false;
		}
		return true;
	};

	await page.locator("zk=@button:eq(0)").click(); // the button for 'Bottom Div target'
	await expect
		.poll(() => shownInBothDivs(page.locator("zk=$t2")), {
			message: "'Bottom Div target' should be scrolled into view",
		})
		.toBe(true);

	await page.locator("zk=@button:eq(1)").click(); // the button for 'Top Div target'
	await expect
		.poll(() => shownInBothDivs(page.locator("zk=$t1")), { message: "'Top Div target' should be scrolled into view" })
		.toBe(true);
});
