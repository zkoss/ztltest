import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1892464Test.scala.
test("B30-1892464", async ({ page }) => {
	await runZTL(
		`<window id="mainwin">
			If you see two same groupbox, it is correct!
			<groupbox id="gbx2">
				<caption label="caption2"/>
				<label value="clone a groupbox"/>
			</groupbox>

			<zscript>
				Groupbox gbx3 = gbx2.clone();
				gbx3.setId("gbx3");
				gbx3.setParent(mainwin);
			</zscript>
		</window>`,
	);
	const gbx2 = page.locator("zk=$gbx2");
	const gbx3 = page.locator("zk=$gbx3");

	// Verify if group boxes exists
	await expect(gbx2).toHaveCount(1);
	await expect(gbx3).toHaveCount(1);

	// Verify if group boxes are visible
	await expect(gbx2).toBeVisible();
	await expect(gbx3).toBeVisible();

	// Verify if group boxes are equal
	await expect
		.poll(async () => {
			const c1 = await gbx2.locator("zk=@caption").innerText();
			const c2 = await gbx3.locator("zk=@caption").innerText();
			return c1 === c2;
		})
		.toBe(true);

	await expect
		.poll(async () => {
			const l1 = await gbx2.locator("zk=@label").innerText();
			const l2 = await gbx3.locator("zk=@label").innerText();
			return l1 === l2;
		})
		.toBe(true);
});
