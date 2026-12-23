import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1995373Test.scala.
test("B30-1995373", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<vbox>
				<label value=' Please type a "%" sign into the input element, and then focus out the input element, you should see an error box.' />
				<intbox/>
			</vbox>
		</zk>`,
	);
	const intbox = page.locator("zk=input.z-intbox");
	await intbox.pressSequentially("%");
	await blurField(intbox);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
