import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1804Test.scala.
test("B65-ZK-1804", async ({ page }) => {
	await runZTL(
		`<zk>
			<hbox>
				<calendar id="cal" />
				<label>Should not be able to select year less than 1900 or greater than 2099</label>
			</hbox>
		</zk>`,
	);
	await page.locator("zk=.z-calendar-title .z-calendar-text:eq(1)").click(); // the year in its title
	const cal = page.locator("zk=.z-calendar");
	for (let n = 1; n <= 8; n++) {
		await cal.locator("zkn=right").click(); // its next arrow
	}
	await waitResponse(); // the decade slide leaves no mark when it ends
	await expect(
		page.locator("zk=td:contains(2100)"),
		"Should not be able to select year greater than 2099",
	).toHaveCount(0);

	for (let n = 1; n <= 19; n++) {
		await cal.locator("zkn=left").click(); // its previous arrow
	}
	await waitResponse(); // the decade slide leaves no mark when it ends
	await expect(
		page.locator("zk=td:contains(1899)"),
		"Should not be able to select year less than 1900",
	).toHaveCount(0);
});
