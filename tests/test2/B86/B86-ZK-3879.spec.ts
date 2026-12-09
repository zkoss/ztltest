import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_3879Test.scala.
test("B86-ZK-3879", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=@listbox");
	const paging = page.locator("zk=@paging");
	const listboxHeight = await measure(listbox, "height");
	const pageSize = await evaluateWidget(paging, (w) => w._pageSize);
	const pageCount = await evaluateWidget(paging, (w) => w._pageCount);
	const totalSize = await evaluateWidget(paging, (w) => w._totalSize);
	await page.locator("zk=$pagingId").locator("zk=.z-paging-last").click(); // its last-page button
	await expect(page.locator("zk=@listcell:contains(99-1)")).toBeVisible(); // the last page has arrived
	const lastRow = await evaluateWidget(listbox, (w) => w._nrows);
	await expectEqualWithin(318, listboxHeight, 1);
	expect(pageSize * (pageCount - 1) + lastRow).toBe(totalSize);
});
