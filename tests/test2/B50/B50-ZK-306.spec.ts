import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_306Test.scala.
test("B50-ZK-306", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=$btn");
	const btn2 = page.locator("zk=$btn2");
	const tree = page.locator("zk=$tree");
	const tree2 = page.locator("zk=$tree2");
	const tb = page.locator("zk=$tb");
	const tb2 = page.locator("zk=$tb2");

	const clickItem = (wgt: Locator, index: number) =>
		wgt.locator("zkn=body").locator("zk=.z-treerow").nth(index).click(); // a row in the tree's scrolling area
	const checkNumber = (wgt: Locator, cnt: number) =>
		expect.poll(async () => (await prop(wgt, "innerHTML")).split("@").length).toBe(cnt + 1);

	await clickItem(tree, 1);
	await btn.click({ position: { x: 5, y: 5 } });
	await checkNumber(tb, 1);
	await clickItem(tree, 3);
	const shown = (await tb.textContent())!;
	await btn.click({ position: { x: 5, y: 5 } });
	await expect(tb).not.toHaveText(shown); // the click's change has arrived
	await checkNumber(tb, 1);

	await clickItem(tree2, 1);
	await clickItem(tree2, 2);
	await clickItem(tree2, 3);
	await btn2.click({ position: { x: 5, y: 5 } });
	await checkNumber(tb2, 3);

	await clickItem(tree2, 2);
	await btn2.click({ position: { x: 5, y: 5 } });
	await checkNumber(tb2, 2);
});
