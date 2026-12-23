import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1527Test.scala.
test("B65-ZK-1527", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	Chrome/Safari Only
	1. Open datebox's popup.
	2. Click arrow button of the timebox directly (do not focus on input node), should see the value in datebox changed.
	</label>
			<datebox id="db" cols="20" format="yyyy/MM/dd HH:mm" onCreate="self.value = new Date()" />
		</zk>`,
	);
	await page.locator("zk=.z-datebox").locator("zkn=btn").click(); // its drop-down button
	const timebox = page.locator("zk=.z-timebox"); // the Timebox in the popup
	const real = timebox.locator("zkn=real"); // its input
	await expect(timebox).toBeVisible(); // the popup has opened

	const before = await real.inputValue();
	await timebox.locator("zkn=btn-down").click(); // its down arrow
	await expect(real, "should see the value in datebox changed").not.toHaveValue(before);
});
