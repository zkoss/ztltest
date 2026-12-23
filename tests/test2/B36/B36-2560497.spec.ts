import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2560497Test.scala.
test("B36-2560497", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox>
				Click the first button and click the second button.
				Then click the datebox popup.
				<separator />
				you should not see any error message
			</vbox>
			<datebox id="DTbox" />
			<button id="b1" label="hh:mm">
				<attribute name="onClick"><![CDATA[
					DTbox.setFormat("hh:mm");
				]]></attribute>
			</button>
			<button id="b2" label="ddMMyy">
				<attribute name="onClick"><![CDATA[
					DTbox.setFormat("ddMMyy");
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$b1").click();
	await page.locator("zk=$b2").click();
	await page.locator("zk=$DTbox").locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
