import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2290Test.scala.
test("B70-ZK-2290", async ({ page }) => {
	await runZTL();
	// can't work correctly in ie9, ie10
	// ignore both of them instead.
	const headers = page.locator("zk=.z-listheader");
	const h1 = headers.nth(1); // "Someheader2"
	const h6 = headers.nth(6); // "Someheader7"
	// 3 px inside each right edge: where a header's width ends, a pointer presses the next header
	await h1.dragTo(h6, {
		sourcePosition: { x: (await measure(h1, "width")) - 3, y: 10 },
		targetPosition: { x: (await measure(h6, "width")) - 3, y: 10 },
	});
	await expect(hasHScrollbar(page.locator("zk=.z-listbox-body")), "browser should show scrollbar.").toBe(true);
});
