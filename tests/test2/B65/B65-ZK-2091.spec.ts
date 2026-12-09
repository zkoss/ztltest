import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2091Test.scala.
test("B65-ZK-2091", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
  		1. Copy the following number to the doublebox: 100000000000000000000
  		2. Unfocus the doublebox.
  		3. Should see any js error.
  	</label>
			<doublebox width="200px">
				<attribute name="onChange"><![CDATA[
					self.getValue();
				]]></attribute>
			</doublebox>
		</zk>`,
	);
	await page.locator("zk=.z-doublebox").pressSequentially("100000000000000000000");
	await waitResponse(); // the check below must see an error the typing would raise
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
