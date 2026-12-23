import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2070Test.scala.
test("B70-ZK-2070", async ({ page }) => {
	await runZTL(
		`<?page title="Grid onScroll" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window title="Grid onScroll" border="normal">
				<zscript>Object[] o = new Object[50];</zscript>
				<label>
					scroll down "Grid1", then "Grid2" scroll position should synchronized.
				</label>
				<hlayout>
					<grid id="grid1" width="100px" height="150px">
						<columns>
							<column label="Grid1" />
						</columns>
						<rows>
							<row forEach="\${o}">
								<label value="item \${forEachStatus.index}"/>
							</row>
						</rows>
					</grid>
					<grid id="grid2" width="100px" height="150px">
						<columns>
							<column label="Grid2" />
						</columns>
						<rows>
							<row forEach="\${o}">
								<label value="item \${forEachStatus.index}"/>
							</row>
						</rows>
					</grid>
				</hlayout>
				<zscript><![CDATA[
					grid1.setWidgetListener("onScroll", "this.$f('grid2').ebody.scrollTop = this.ebody.scrollTop;");
				]]></zscript>
			</window>
		</zk>`,
	);
	const g0 = page.locator("zk=.z-grid").nth(0); // "Grid1"
	const g1 = page.locator("zk=.z-grid").nth(1); // "Grid2"

	await verScroll(g0, 1);
	const message = "then Grid2 scroll position should synchronized.";
	await expect(g0.locator("zk=.z-row:contains(49)"), message).toHaveCount(1);
	await expect(g1.locator("zk=.z-row:contains(49)"), message).toHaveCount(1);
});
