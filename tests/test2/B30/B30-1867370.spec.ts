import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1867370Test.scala.
test("B30-1867370", async ({ page }) => {
	await runZTL();
	const mybutton = page.locator("zk=$mybutton");
	const next = page.locator("zk=@paging").locator("zk=.z-paging-next");
	const previous = page.locator("zk=@paging").locator("zk=.z-paging-previous");
	const options = page.locator("zk=@label:contains(Options)");
	const type = page.locator("zk=@label:contains(Type)");
	const row0Cell = page.locator("zk=.z-row:eq(0) .z-row-inner:eq(1)"); // the first row's "Content1" cell
	const row1Cell = page.locator("zk=.z-row:eq(1) .z-row-inner:eq(1)"); // the second row's "Content1" cell
	await mybutton.click();
	await expectEqualWithin(0, measure(row0Cell, "outerWidth"), 1);
	await expectEqualWithin(0, measure(row1Cell, "outerWidth"), 1);
	await next.click();
	await expect(options).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(1, await page.locator("zk=.z-row").count(), 1);
	await expectEqualWithin(0, measure(row0Cell, "outerWidth"), 1);
	await previous.click();
	await expect(type).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(0, measure(row0Cell, "outerWidth"), 1);
	await expectEqualWithin(0, measure(row1Cell, "outerWidth"), 1);
	await mybutton.click();
	await expect(measure(row0Cell, "outerWidth")).not.toBe(0);
	await expect(measure(row1Cell, "outerWidth")).not.toBe(0);
	await next.click();
	await expect(options).toBeVisible(); // the click's change has arrived
	await expect(measure(row0Cell, "outerWidth")).not.toBe(0);
	await previous.click();
	await expect(type).toBeVisible(); // the click's change has arrived
	await expect(measure(row0Cell, "outerWidth")).not.toBe(0);
	await expect(measure(row1Cell, "outerWidth")).not.toBe(0);
});
