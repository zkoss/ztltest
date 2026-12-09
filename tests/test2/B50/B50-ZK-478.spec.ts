import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_478Test.scala.
test("B50-ZK-478", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>The Imagemap size should be 300px by 300px.</div>
			<imagemap id="imap" width="300px" height="300px" src="/test2/img/icon_browser.png" />
		</zk>`,
	);
	const real = page.locator("zk=$imap").locator("zkn=real"); // its image
	await expect(measure(real, "outerHeight"), "the image size should be 300 x 300").toBe(300);
	await expect(measure(real, "outerWidth"), "the image size should be 300 x 300").toBe(300);
});
