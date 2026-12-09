import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_647Test.scala.
test("B50-ZK-647", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="10px" />
			<div height="20px">Check whether all the style of the 'Test' below are correct,</div>
			<div height="20px">color:#0000CC; font-family:"courier new","times new roman",""; font-size:30px;</div>
			<label id="lb" value='Test'
				style='color:#0000CC; font-family:"courier new","times new roman",""; font-size:30px;'/>
		</zk>`,
	);
	await expect(
		measure(page.locator("zk=$lb"), "height"),
		"the style of font-size should be applied",
	).toBeGreaterThanOrEqual(30);
});
