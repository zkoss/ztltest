import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2009503Test.scala.
test("B30-2009503", async ({ page }) => {
	await runZTL(
		`<zk>
			1.Type "May/02/2008" into datebox , if no error , the bug fixed.
			<separator />
			format="MMM/dd/yyyy".<datebox  format="MMM/dd/yyyy"/>
		</zk>`,
	);
	const real = page.locator("zk=@datebox").locator("zkn=real"); // its input
	await real.pressSequentially("May/02/2008");
	await blurField(real);
	await waitResponse(); // the checks below must see the reply
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await expect(page.locator('zk=@window[title="ZK Test"]')).toHaveCount(0);
});
