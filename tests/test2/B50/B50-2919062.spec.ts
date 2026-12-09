import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2919062Test.scala.
test("B50-2919062", async ({ page }) => {
	await runZTL(
		`<zk>
			Please type "-0" into the inputbox, and then click outside of it, you should not see any error message.
			<separator/>
			<intbox constraint="no negative"/>
		</zk>`,
	);
	const intbox = page.locator("zk=@intbox");
	await intbox.pressSequentially("-0");
	await blurField(intbox);
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
});
