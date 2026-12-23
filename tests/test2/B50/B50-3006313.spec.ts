import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3006313Test.scala.
test("B50-3006313", async ({ page }) => {
	await runZTL();
	const ib1 = page.locator("zk=$ib1");
	const ib2 = page.locator("zk=$ib2");
	// pressed at its centre: its top-left corner is rounded off, and a pointer there presses the slider's track
	await dragAndDrop(page.locator("zk=$sld").locator("zkn=btn"), { x: 50, y: 0 }); // its knob
	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	await page.locator("zk=$btn1").click();
	await expect(ib1).not.toHaveValue("0"); // the click's change has arrived
	await expect(ib2).not.toHaveValue("50");
	await expectEqual(prop(ib1, "value"), prop(ib2, "value"));
});
