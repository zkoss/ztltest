import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2900377Test.scala.
test("B50-2900377", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see the panel is closed.
			<panel id="panel" title="Panel" border="normal" collapsible="true" open="false">
				<panelchildren>
					<label>test</label>
				</panelchildren>
			</panel>
		</zk>`,
	);
	await expect(page.locator("zk=.z-panel").locator("zkn=body")).toHaveCSS("display", "none"); // its body
});
