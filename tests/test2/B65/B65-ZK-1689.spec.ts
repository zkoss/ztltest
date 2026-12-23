import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1689Test.scala.
test("B65-ZK-1689", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				void updateInfo(Window win, Label lLabel, Label tLabel) {
					lLabel.setValue(win.getLeft());
					tLabel.setValue(win.getTop());
				}
			]]></zscript>
			<label multiline="true">
	1. Move the popup window
	2. Minimize/Maximize the popup window.
	3. Click restore button.
	4. If the Left/Top value changed, it is a bug.
	</label>
			<window title="parent win" border="normal">
				<window id="rWin" title="relative win"
					border="normal" mode="popup" position="parent"
					minimizable="true" maximizable="true"
					onCreate="updateInfo(self, lLabel, tLabel);"
					onMove="updateInfo(self, lLabel, tLabel);"
					onMaximize="updateInfo(self, lLabel, tLabel);"
					onMinimize="updateInfo(self, lLabel, tLabel);">
				</window>
				Left: <label id="lLabel" />
				Top: <label id="tLabel" />
				<separator />
				<button label="restore">
					<attribute name="onClick"><![CDATA[
						rWin.setVisible(true);
					]]></attribute>
				</button>
			</window>
		</zk>`,
	);
	const position = { x: 2, y: 2 };
	const popupWin = page.locator("zk=@window.z-window-popup:contains(relative win)");
	const parentWin = page.locator("zk=@window.z-window-embedded:contains(parent win)");
	const src = popupWin.locator("zkn=cap"); // its title bar
	const target = parentWin.locator("zkn=cap"); // its title bar
	const leftLabel = page.locator("zk=.z-label:contains(px):eq(0)"); // the Left value
	const topLabel = page.locator("zk=.z-label:contains(px):eq(1)"); // the Top value
	await src.dragTo(target, { sourcePosition: position, targetPosition: position });

	const left = (await leftLabel.textContent())!;
	const top = (await topLabel.textContent())!;
	const max = popupWin.locator("zkn=max"); // its maximize button

	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	await max.click();

	await max.click();

	await page.locator("zk=.z-button:contains(restore)").click();
	await waitResponse(); // the checks below must see the reply

	await expect(leftLabel, "the Left value should not change").toHaveText(left);
	await expect(topLabel, "the Top value should not change").toHaveText(top);
});
