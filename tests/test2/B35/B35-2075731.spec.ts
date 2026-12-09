import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075731Test.scala.
test("B35-2075731", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<zk>
			If you can't the loading progress bar to keep alive, the bug is fixed.
			<panel title="table1" border="normal"  collapsible="true">
				<panelchildren>
					<tablelayout>
						<tablechildren>
							<panel>
								<panelchildren>
									<label value="Panel" />
								</panelchildren>
							</panel>
						</tablechildren>
					</tablelayout>
					Panel
				</panelchildren>
			</panel>
		</zk>`,
	);

	// Check loading
	await expect(page.locator("zk=.z-loading-icon")).toHaveCount(0);
});
