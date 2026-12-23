import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3048Test.scala.
test("B80-ZK-3048", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=.z-listbox-body"); // the listboxes' scrolling areas
	await listbox.nth(0).evaluate((n) => {
		n.scrollTop = 1000;
	});
	let listitem = listbox.nth(0).locator("zk=.z-listitem").last();
	let itemBottom = (await measure(listitem, "offsetTop")) + (await measure(listitem, "outerHeight"));
	let bodyBottom = (await measure(listbox.nth(0), "offsetTop")) + (await measure(listbox.nth(0), "outerHeight"));
	await expectEqualWithin(itemBottom, bodyBottom, 1);

	await listbox.nth(1).evaluate((n) => {
		n.scrollLeft = 1000;
	});
	listitem = listbox.nth(1).locator("zk=.z-listitem").first();
	let itemRight = (await measure(listitem, "offsetLeft")) + (await measure(listitem, "outerWidth"));
	let bodyRight = (await measure(listbox.nth(1), "offsetLeft")) + (await measure(listbox.nth(1), "outerWidth"));
	await expectEqualWithin(itemRight, bodyRight, 1);

	await listbox.nth(2).evaluate((n) => {
		n.scrollTop = 1000;
		n.scrollLeft = 1000;
	});
	listitem = listbox.nth(2).locator("zk=.z-listitem").last();
	itemBottom = (await measure(listitem, "offsetTop")) + (await measure(listitem, "outerHeight"));
	bodyBottom = (await measure(listbox.nth(2), "offsetTop")) + (await measure(listbox.nth(2), "outerHeight"));
	await expectEqualWithin(itemBottom, bodyBottom, 1);
	itemRight = (await measure(listitem, "offsetLeft")) + (await measure(listitem, "outerWidth"));
	bodyRight = (await measure(listbox.nth(2), "offsetLeft")) + (await measure(listbox.nth(2), "outerWidth"));
	await expectEqualWithin(itemRight, bodyRight, 1);
});
