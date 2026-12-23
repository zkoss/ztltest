import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_765Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
test("B60-ZK-765", async ({ page }) => {
	await runZTL();
	const btnOne = page.locator("zk=$btnOne");
	const btnTwo = page.locator("zk=$btnTwo");
	const btnThree = page.locator("zk=$btnThree");
	const item1 = page.locator("zk=.z-listitem:contains(Item 1)").first(); // "Item 1", before "Item 10" to "Item 19"

	await btnTwo.click();
	await expect(
		page
			.locator("zk=$msg:contains(selected index is undefined, no selection)")
			.or(page.locator("zk=$msg:contains(selected index is -1)")),
		"message should be 'selected index is undefined, no selection or ... index is -1 ...'",
	).toHaveCount(1);
	await item1.click();
	await btnTwo.click();
	await expect(
		page.locator("zk=$msg:contains(selected index is 1, widget selected is true)"),
		"message should be 'selected index is 1, widget selected is true'",
	).toHaveCount(1);
	await btnOne.click();
	await waitResponse(); // its reply redraws the listbox, which the next click reads
	await btnTwo.click();
	await expect(
		page.locator("zk=$msg:contains(selected index is 1, widget selected is true)"),
		"message should be 'selected index is 1, widget selected is true'",
	).toHaveCount(1);

	await page.reload();

	await btnThree.click();
	await expect(
		page.locator("zk=$msg:contains(selected no selection)"),
		"message should be 'selected no selection'",
	).toHaveCount(1);
	await item1.click();
	await btnThree.click();
	await expect(
		page.locator("zk=$msg:contains(selected index is 1)"),
		"message should be 'selected index is 1'",
	).toHaveCount(1);
	await btnOne.click();
	await waitResponse(); // its reply redraws the listbox, which the next click reads
	await btnThree.click();
	await expect(
		page.locator("zk=$msg:contains(selected index is 1)"),
		"message should be 'selected index is 1'",
	).toHaveCount(1);
});
