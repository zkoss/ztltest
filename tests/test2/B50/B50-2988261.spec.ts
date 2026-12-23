import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2988261Test.scala.
test("B50-2988261", async ({ page }) => {
	await runZTL(
		`<zk>
			<portallayout width="100%" height="100%" maximizedMode="whole">
				<portalchildren width="50%" height="100%">
					<panel id="panel" border="normal" title="test" height="400px" maximizable="true">
						<toolbar>
							<combobox id="cb"/>
						</toolbar>
						<panelchildren>
							<window width="100%" height="100%" />
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const panel = page.locator("zk=$panel");
	const cb = page.locator("zk=$cb");
	const pp = cb.locator("zkn=pp"); // its popup
	await panel.locator("zkn=max").click(); // its maximize button
	await cb.locator("zkn=btn").click(); // its drop-down button
	await expect
		.poll(async () => parseInt(await prop(pp, "style.zIndex")) > parseInt(await prop(panel, "style.zIndex")))
		.toBe(true);
});
