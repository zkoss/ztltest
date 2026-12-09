import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1913290Test.scala.
test("B30-1913290", async ({ page }) => {
	await runZTL(
		`<zk>
			<label value="If you cannot see any error, that is correct!"/>
			<chart id="mychart" type="time_series" width="400" height="200" threeD="false" fgAlpha="128"/>
			<zscript><![CDATA[
				XYModel myModel = new SimpleXYModel();
				myModel.addValue(new Integer(1), new Integer(10000), new Integer(89));
				mychart.setModel(myModel);
			]]></zscript>
		</zk>`,
	);
	await expect(page.locator("zk=.z-chart").locator("zkn=real")).toBeVisible(); // the chart's image
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
