import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1990423Test.scala.
test("B30-1990423", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<window title="toolbar demo" border="normal" width="300px" id="win">
				Each button works well.
				<button label="has border" onClick='win.border = "normal"'/>
				<button label="none border" onClick='win.border = "none"'/>
			</window>
		</zk>`,
	);
	// Button "none border"
	await page.locator("zk=@button:eq(1)").click();
	// Test if border isn't pressent
	await expect(page.locator("zk=@window:eq(0)")).toContainClass("z-window-noborder");
	// Button "has border"
	await page.locator("zk=@button:eq(0)").click();
	// Test if border is pressent
	await expect(page.locator("zk=@window:eq(0)")).not.toContainClass("z-window-noborder");
});
