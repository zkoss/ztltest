import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1617Test.scala.
test("B65-ZK-1617", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(Rename)").click();
	const src = page.locator("zk=.z-panel-header");
	const pos = page.locator("zk=$pos");
	await expect(src).toContainText("Change Title"); // the click's change has arrived
	await dragAndDrop(src, { x: 100, y: 100 });
	await expect
		.poll(async () => (await prop(pos, "textContent")) !== String(await measure(src, "offsetTop")), {
			message: "it should be able to drag and drop.",
		})
		.toBe(true);
});
