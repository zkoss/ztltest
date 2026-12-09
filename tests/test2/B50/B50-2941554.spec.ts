import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2941554Test.scala.
test("B50-2941554", async ({ page }) => {
	// the div leaves room above the textbox for the error box
	await runZTL(
		`<tabbox>
			<tabs>
				<tab id="t1" label="t1"/>
				<tab id="t2" label="t2"/>
			</tabs>
			<tabpanels>
				<tabpanel>
					<div height="80px"/>
					<textbox constraint="no empty, after_start" focus="true"/>
					<button id="btn" label="click me" popup="pp"/>
					<popup width="300px" id="pp">
						After click the t2 tab, the popup and the errorbox should be hidden.
					</popup>
				</tabpanel>
			</tabpanels>
		</tabbox>`,
	);
	const popup = page.locator("zk=@popup");
	const errorbox = page.locator("zk=@errorbox");
	await expect(popup).toHaveCount(0);
	await expect(errorbox).toHaveCount(0);
	await page.locator("zk=@button").click();
	await expect(popup).toBeVisible();
	await expect(errorbox).toBeVisible();
	await page.locator("zk=$t2").click();
	await expect(popup).toBeHidden();
	await expect(errorbox).toBeHidden();
});
