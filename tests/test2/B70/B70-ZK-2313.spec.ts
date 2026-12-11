import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2313Test.scala.
test("B70-ZK-2313", async ({ page }) => {
	await runZTL();
	const b1 = page.locator("zk=@button:eq(0)"); // "Test Listitem.setSelected()"
	const b2 = page.locator("zk=@button:eq(1)"); // "Test Listbox.setSelectedIndex()"
	const b3 = page.locator("zk=@button:eq(2)"); // "Test Listbox.setSelectedItem()"
	const lists = page.locator("zk=@listbox");
	const body = (index: number) => lists.nth(index).locator("zkn=body"); // the listbox's scrolling area
	await b1.click();
	await waitResponse(); // a Listbox reports a scroll 300 ms later
	for (let index = 0; index < 8; index++) {
		await expect(measure(body(index), "scrollTop"), "scrolling should be changed after button click.").not.toBe(0);
	}

	await b2.click();
	await waitResponse(); // a Listbox reports a scroll 300 ms later
	for (let index = 0; index < 8; index++) {
		await expect(
			measure(body(index), "scrollTop"),
			`listbox ${index + 1} should scroll back to its first item`,
		).toBeLessThan(1);
	}

	await b3.click();
	for (let index = 0; index < 8; index++) {
		await expect(measure(body(index), "scrollTop"), "scrolling should be changed after button click.").not.toBe(0);
	}
});
