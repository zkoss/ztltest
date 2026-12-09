import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2453Test.scala.
test("B70-ZK-2453", async ({ page }) => {
	await runZTL(
		`<zk>
			<window border="normal" title="Progressmeter in 7.0.3 with 'visible=false' give JS error, page rendering is stopped" >
				<label multiline="true">
    	1. you should load this page without js error.
    </label>
				<progressmeter id="progressMeter" visible="false" />

			</window>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
