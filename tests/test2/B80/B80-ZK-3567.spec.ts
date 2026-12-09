import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3567Test.scala.
test("B80-ZK-3567", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	const dragged = page.locator("zk=.z-listitem").nth(0); // the draggable item
	await dragdropTo(dragged, { x: 10, y: 10 }, { x: 100, y: 200 });
	await waitResponse(); // the check below must see the drag's end
	await expect(log).toBe("");
	await page.locator("zk=.z-listitem").nth(1).click(); // "Select Me"
	await waitResponse(); // the check below must see the reply
	await expect(log).toBe("");
	await page.locator("zk=.z-button").hover();
	await waitResponse(); // the check below must see the hover's effect
	await expect(log).toBe("");
});
