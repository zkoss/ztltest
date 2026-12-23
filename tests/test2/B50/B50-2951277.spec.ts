import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2951277Test.scala.
test("B50-2951277", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see the value <label id="l" style="font-weight:bold"/> in the textbox.
			<separator/>
			<textbox id="test" cols="35"/>
			<zscript>
				test.setText("Just a \\"test\\" with quotes");
				l.setValue("Just a \\"test\\" with quotes");
			</zscript>
		</zk>`,
	);
	await expect(page.locator("zk=$test")).toHaveValue('Just a "test" with quotes');
});
