import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2786500Test.scala.
test("B36-2786500", async ({ page }) => {
	await runZTL(
		`<zk>
			<label id="desp" value="Please press both labels, and they should work well." />
			<vbox>
				<label id="label1" value="Click 1" onClick="title.open(title)"
				/>
				<label id="label2" value="Click 2" popup="title" />
			</vbox>
			<menupopup id="title" >
				<menuitem label="test"/>
			</menupopup>
		</zk>`,
	);
	const labels = page.locator("zk=@label");
	const menuitem = page.locator("zk=@menuitem");
	await page.locator("zk=$label1").click();
	await expect(menuitem).toBeVisible();
	await page.locator("zk=$desp").click({ position: { x: 80, y: 3 } });
	await expect(menuitem).toBeHidden();
	await labels.nth(2).click(); // "Click 2"
	await expect(menuitem).toBeVisible();
});
