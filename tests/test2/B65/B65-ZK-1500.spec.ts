import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1500Test.scala.
test("B65-ZK-1500", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				void onMaximize(Component comp) {
					if (comp.isMaximized()) {
						comp.setClosable(false);
					} else {
						comp.setClosable(true);
					}
				}
			]]></zscript>
			<label multiline="true">
                      1. Click panel's maximize icon to maximize.
	2. Click panel's restore icon, the size should the same before maximized.
	Also test on Window.
                    </label>
			<panel title="panel" border="normal" width="300px" height="200px" minimizable="true" collapsible="true" closable="true" maximizable="true" onMaximize="onMaximize(self)">
				<panelchildren></panelchildren>
			</panel>
			<window title="window" border="normal" width="300px" height="200px" minimizable="true" closable="true" maximizable="true" onMaximize="onMaximize(self)" maximized="true">
			</window>
		</zk>`,
	);
	const panel = page.locator("zk=@panel");
	const panelWidth = await measure(panel, "width");
	const panelHeight = await measure(panel, "height");
	const panelMax = panel.locator("zkn=max"); // its maximize button
	const panelClose = panel.locator("zkn=close"); // its close button

	await panelMax.click();
	await expect(panelClose).toHaveCount(0); // the click's change has arrived
	await panelMax.click();
	await expect(panelClose).toHaveCount(1); // the click's change has arrived
	await expect(measure(panel, "width"), "the width should the same before maximized").toBe(panelWidth);
	await expect(measure(panel, "height"), "the height should the same before maximized").toBe(panelHeight);

	const win = page.locator("zk=@window");
	const windowWidth = await measure(win, "width");
	const windowHeight = await measure(win, "height");
	const windowMax = win.locator("zkn=max"); // its maximize button
	const windowClose = win.locator("zkn=close"); // its close button

	await windowMax.click();
	await expect(windowClose).toHaveCount(1); // the click's change has arrived
	await windowMax.click();
	await expect(windowClose).toHaveCount(0); // the click's change has arrived
	await expect(measure(win, "width"), "the width should the same before maximized").toBe(windowWidth);
	await expect(measure(win, "height"), "the height should the same before maximized").toBe(windowHeight);
});
