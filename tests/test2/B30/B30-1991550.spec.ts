import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1991550Test.scala.
test("B30-1991550", async ({ page }) => {
	await runZTL(
		`<groupbox id="gb" mold="3d" width="300px">
			<caption image="/test2/img/inet.png" label="fruits">
				<toolbarbutton label="action" image="/test2/img/inet.png">
				</toolbarbutton>
			</caption>
			When you click the right image, this groupbox cannot be collapsed, but the left image can.
		</groupbox>`,
	);
	const image = page.locator("zk=.z-caption-image");
	const label = page.locator("zk=.z-label"); // the groupbox's text

	// Click on the first image to collapse the groupbox
	await image.click();

	// The label in the groupbox must be invisible
	await expect(label).toBeHidden();

	// Click on the first image to bring back the groupbox
	await image.click();

	// Click on the second image (toolbarbutton)
	await page.locator("zk=.z-toolbarbutton").click();
	await waitResponse(); // the check below must see any collapse the click starts

	// The label in the groupbox must be visible (not collapsed)
	await expect(label).toBeVisible();
});
