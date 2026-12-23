import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3190542Test.scala.
test("B50-3190542", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click Maximize icon. the panel will become lagger.</li>
					<li>Click restore icon. that shall not error happen.</li>
				</ol>
			]]></html>
			<portallayout id="pl" maximizedMode="whole">
				<portalchildren >
					<panel height="150px" title="panel" border="normal"
						maximizable="true" onMaximize="">
						<panelchildren>
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const panel = page.locator("zk=@panel");
	const icon = page.locator("zk=.z-panel-icon"); // the panel's maximize button, its restore button once maximized
	const screenwidth = await measure(page.locator("zk=$pl").locator("xpath=.."), "width");
	const x = await measure(panel, "width");
	await icon.click();
	await expect(measure(panel, "width")).toBeGreaterThan(x);
	await expect(measure(panel, "width")).toBeGreaterThan(screenwidth - 10);
	await icon.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=@window")).toHaveCount(0);
});
