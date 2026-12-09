import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F35/F35_1444991Test.scala.
test("F35-1444991", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<button label="restore window" visible="false" onClick="win.minimized = !win.minimized; self.visible = win.minimized;"/>
			<window id="win" border="normal" title="Maximize and Minimize Demo" height="400px" width="350px" sizable="true" maximizable="true"
				minimizable="true" closable="true" mode="overlapped">
				<attribute name="onMaximize">
					if (self.maximized)
						alert("The window is maximized!");
				</attribute>
				<attribute name="onMinimize">
					if (self.minimized) {
						alert("The window is minimized!");
						btn.visible = self.minimized;
					}
				</attribute>
				Please test both maximize and minimize buttons, and then they work well.
			</window>
		</zk>`,
	);
	const win = page.locator("zk=$win");
	const body = page.locator("body");
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	const ok = page.locator("zk=@window @button"); // the alert's OK button
	await win.locator("zkn=max").click(); // its maximize button
	await expect(alert.locator("zk=@label")).toHaveText("The window is maximized!");
	await ok.click();
	await expect(alert).toHaveCount(0); // the alert has closed
	await expectEqual(measure(body, "outerWidth"), measure(win, "outerWidth"));
	await expectEqual(measure(body, "outerHeight"), measure(win, "outerHeight"));
	await win.locator("zkn=min").click(); // its minimize button
	await expect(alert.locator("zk=@label")).toHaveText("The window is minimized!");
	await ok.click();
	await expect(alert).toHaveCount(0); // the alert has closed
	await expect(win).toBeHidden();
});
