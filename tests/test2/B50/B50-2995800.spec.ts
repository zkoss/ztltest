import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2995800Test.scala.
test("B50-2995800", async ({ page }) => {
	await runZTL(
		`<zk>
			<portallayout id="pl" maximizedMode="whole">
				<portalchildren>
					<panel id="panel" border="normal" height="400px" collapsible="true"
						closable="true" maximizable="true" title="Panel">
						<panelchildren>
							<window width="100%" height="100%" />
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const pl = page.locator("zk=$pl");
	const h = await measure(pl, "height");
	await page.locator("zk=$panel").locator("zkn=max").click(); // its maximize button
	await expect(measure(pl, "height")).toBe(h);
});
