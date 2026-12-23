import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B95/B95_ZK_4661Test.scala.
test("B95-ZK-4661", async ({ page }) => {
	await runZTL();
	const dragDropAndCheck = async () => {
		const panelHead = page.locator("zk=.z-panel-head").nth(0); // Panel1's title bar
		await dragAndDrop(panelHead, { x: 20, y: 20 });
		await waitResponse(); // the check must see a move's reply, which logs "moved!"
		await expect(getZKLog(), "panel should not move").toBe("");
	};

	await dragDropAndCheck();
	// do it again
	await dragDropAndCheck();
});
