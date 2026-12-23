import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1868454Test.scala.
test("B30-1868454", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>If a modal window is nested within another modal window, the inner one
				is "NOT" shown only inside the borders of the outer one.
				It means you should able to see window 2.</n:p>
			<button id="goBtn" label="go" onClick="win1.doModal()" />
			<window title="window 1" width="400px" height="400px" id="win1"
				visible="false">
				<button id="win2Btn" label="open window 2" onClick="win2.doModal()" />
				<button id="detachBtn1" label="close window 1" onClick="win1.detach()" />
				<window title="window 2" id="win2" visible="false" width="400px">
					<label value="window 2" />
					<button id="detachBtn2" label="close window 2" onClick="win2.detach()" />
				</window>
			</window>
		</zk>`,
	);
	await page.locator("zk=$goBtn").click();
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
