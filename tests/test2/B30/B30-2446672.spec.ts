import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2446672Test.scala.
test("B30-2446672", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click on the image, you should not see any dialog.
			<toolbarbutton id="tbb" disabled="true" image="/test2/img/defender.gif"
				onClick='alert("Defender")' />
		</zk>`,
	);
	// disabled, which za11y marks aria-disabled: Playwright's click waits for that to clear unless forced
	await page.locator("zk=$tbb").click({ force: true });
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-window-highlighted")).toHaveCount(0);
});
