import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3215556Test.scala.
test("B50-3215556", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>IE only</li>
					<li>Click maximal icon of the panel.</li>
					<li>Click close icon of the panel.</li>
					<li>It shall not js error happen.</li>
				</ol>
			]]></html>
			<portallayout maximizedMode="whole">
				<portalchildren>
					<panel maximizable="true" closable="true">
						<caption>aaa</caption>
						<panelchildren>
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const panel = page.locator("zk=.z-panel");
	await panel.locator("zkn=max").click(); // its maximize button
	await panel.locator("zkn=close").click(); // its close button
	await expect(panel).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
