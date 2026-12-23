import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2813877Test.scala.
test("B36-2813877", async ({ page }) => {
	await runZTL();
	const win = page.locator("zk=$win");
	await page.locator('zk=@button[label="Overlap"]').click();
	await waitResponse(); // the drag below needs the window overlapped and sizable, as only the reply makes it
	await dragdropTo(win, { x: 341, y: 292 }, { x: 619, y: 298 });
	await dragdropTo(page.locator("zk=@caption"), { x: 174, y: 19 }, { x: 176, y: 66 });
	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	await page.locator('zk=@button[label="Embed"]').click();
	await waitResponse(); // its reply puts the window back above the buttons, which would move a click made meanwhile
	await page.locator('zk=@button[label="Popup"]').click();
	await waitResponse(); // the drag below needs the window in popup mode, as only the reply makes it
	const width = await measure(win, "outerWidth");
	// its right border, the outer 5 px where ZK starts a resize
	await dragdropTo(win, { x: width - 3, y: 222 }, { x: width - 3 + 305, y: 218 });
});
