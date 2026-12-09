import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1873950Test.scala.
test("B30-1873950", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			It is wrong, when modals are nested, the inner one is positioned to the left of the screen center.(IE only)
			<button id="win1Btn" label="go" onClick="win1.doModal()" />
			<window id="win1" width="300px" height="200px" visible="false"
				title="1" style="overflow:visible" closable="true">
				<button id="win2Btn" label="go" onClick="win2.doModal()" />
				<window id="win2" width="300px" height="200px" visible="false"
					title="2" closable="true">
					<button label="go" disabled="true" />
				</window>
			</window>
		</zk>`,
	);
	await page.locator("zk=$win1Btn").click();
	await page.locator("zk=$win2Btn").click();
	// Check z-index exists or not.
	await expect
		.poll(async () => {
			const win1ZIndex = await prop(page.locator("zk=$win1"), "style.zIndex");
			const win2ZIndex = await prop(page.locator("zk=$win2"), "style.zIndex");
			return parseInt(win2ZIndex) > parseInt(win1ZIndex);
		})
		.toBe(true);
});
