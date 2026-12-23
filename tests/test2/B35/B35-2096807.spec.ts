import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2096807Test.scala.
test("B35-2096807", async ({ page }) => {
	await runZTL();
	const paging = page.locator("zk=@paging");
	const next = paging.locator("zk=.z-paging-next");
	// Previous disabled in first page
	const first = paging.locator("zk=.z-paging-first");
	const last = paging.locator("zk=.z-paging-last");
	const prev = paging.locator("zk=.z-paging-previous");

	// Verify disabled and enabled pagging buttons
	await expect(next).toHaveCount(1);
	await expect(next).not.toHaveAttribute("disabled");

	await expect(last).toHaveCount(1);
	await expect(last).not.toHaveAttribute("disabled");

	// first & prev are disabled
	await expect(first).not.toHaveAttribute("disabled", "");

	await expect(prev).not.toHaveAttribute("disabled", "");

	// click next button
	await next.click();
	await expect(page.locator("zk=.z-listcell").first()).toHaveText("20-1"); // the click's change has arrived

	// Verify all pagging enabled
	await expect(next).not.toHaveAttribute("disabled");
	await expect(next).toHaveCount(1);

	await expect(last).not.toHaveAttribute("disabled");
	await expect(last).toHaveCount(1);

	await expect(first).not.toHaveAttribute("disabled");
	await expect(first).toHaveCount(1);

	await expect(prev).not.toHaveAttribute("disabled");
	await expect(prev).toHaveCount(1);

	await last.click();
	await expect(page.locator("zk=.z-listcell").first()).toHaveText("80-1"); // the click's change has arrived

	// Verify last & next disabled
	await expect(next).not.toHaveAttribute("disabled", "");
	await expect(last).not.toHaveAttribute("disabled", "");

	await expect(first).not.toHaveAttribute("disabled");
	await expect(first).toHaveCount(1);

	await expect(prev).not.toHaveAttribute("disabled");
	await expect(prev).toHaveCount(1);
});
