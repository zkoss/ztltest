import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823357Test.scala.
test("B30-1823357", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				[ 1823357 ] auxHeader(IE)- Can not change rowspan dynamically</br>
			]]></html>
			<tree id="tree2" width="240px">
				<treecols>
					<treecol label="A" />
					<treecol label="B" />
					<treecol label="C" />
				</treecols>
				<auxhead>
					<auxheader id="Phi" label="Phi"  colspan="2" />
				</auxhead>
			</tree>
			<button label="test" onClick="Phi.setColspan(3)" />
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=$Phi")).toHaveAttribute("colspan", "3");
});
