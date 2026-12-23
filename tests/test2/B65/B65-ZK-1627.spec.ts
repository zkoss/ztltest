import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1627Test.scala.
test("B65-ZK-1627", async ({ page }) => {
	await runZTL(
		`<zk>
			1. You should not see any exception after the page loaded.
			<separator/>
			2. Please focus in/out the datebox, you should see an error arrow points to the mid-bottom of the datebox.
			<datebox constraint="no empty, after_end"/>
		</zk>`,
	);
	const datebox = page.locator("zk=.z-datebox");
	await expect(page.locator("zk=.z-window-modal"), "You should not see any exception after the page loaded.").toHaveCount(0);

	await datebox.locator("zkn=real").click();
	await page.locator("zk=.z-label:eq(0)").click();
	const arrow = page.locator("zk=.z-errorbox").locator("zkn=p"); // the error box's arrow
	await expect
		.poll(
			async () => {
				const arrowMid = (await measure(arrow, "offsetLeft")) + (await measure(arrow, "outerWidth")) / 2;
				return Math.abs(arrowMid - (await measure(datebox, "offsetLeft")) - (await measure(datebox, "outerWidth")) / 2);
			},
			{ message: "you should see an error arrow points to the mid-bottom of the datebox." },
		)
		.toBeLessThanOrEqual(2);
});
