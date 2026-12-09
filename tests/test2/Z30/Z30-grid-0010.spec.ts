import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0010Test.scala.
test("Z30-grid-0010", async ({ page }) => {
	await runZTL(
		`<window title="Column should not show up here">
			<grid>
				<columns>
					<column/>
					<column align="center"/>
					<column align="right"/>
				</columns>
				<rows>
					<row>Testing whether header is visible</row>
				</rows>
			</grid>
		</window>`,
	);
	await expect(page.locator("zk=@column:visible")).toHaveCount(0);
	await expect(page.locator("zk=@column")).toHaveCount(3);
});
