import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2015Test.scala.
test("B65-ZK-2015", async ({ page }) => {
	await runZTL(
		`<window title="IE10 Only" xmlns:n="native" border="normal">
			Click show and hide, BB and CC will show and hide normally.
			<button label="show">
				<attribute name="onClick"><![CDATA[
					cell1.setVisible(true);
					cell2.setVisible(true);
				]]></attribute>
			</button>
			<button label="hide">
				<attribute name="onClick"><![CDATA[
					cell1.setVisible(false);
					cell2.setVisible(false);
				]]></attribute>
			</button>

			<grid width="300px" id="grid">
				<columns>
					<column label="col" />
					<column label="col" />
					<column label="col" />
				</columns>
				<rows>
					<row>
						<cell>AA</cell>
						<cell id="cell1">BB</cell>
						<cell id="cell2">CC</cell>
					</row>
				</rows>
			</grid>
		</window>`,
	);
	const show = page.locator("zk=.z-button:contains(show)");
	const bb = page.locator("zk=.z-cell:contains(BB)");
	const cc = page.locator("zk=.z-cell:contains(CC)");
	await show.click();
	await page.locator("zk=.z-button:contains(hide)").click();
	await expect(bb, "BB and CC will hide").toHaveAttribute("style", /none/);
	await expect(cc, "BB and CC will hide").toHaveAttribute("style", /none/);
	await show.click();
	await expect(bb, "BB and CC will show").not.toHaveAttribute("style", /none/);
	await expect(cc, "BB and CC will show").not.toHaveAttribute("style", /none/);
});
