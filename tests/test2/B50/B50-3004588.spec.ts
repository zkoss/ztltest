import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3004588Test.scala.
test("B50-3004588", async ({ page }) => {
	await runZTL(
		`<zk>
			<portallayout id="pl" width="500px" height="500px" maximizedMode="whole">
				<portalchildren width="50%" height="100%" >
					<panel id="panel" border="normal" title="test" height="300px" maximizable="true">
						<panelchildren>
							<window width="100%" height="100%" />
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const pl = page.locator("zk=$pl");
	const panel = page.locator("zk=$panel");
	await panel.locator("zkn=max").click(); // its maximize button
	await expectEqualWithin(measure(pl, "height"), measure(panel, "height"), 5);
});
