import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1877051Test.scala.
test("B30-1877051", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Positive intbox can't accept "+123" as value but it should be.</n:p>
			<intbox id="myIntbox" constraint="no negative,no zero"/>
		</zk>`,
	);
	const myIntbox = page.locator("zk=$myIntbox");
	await myIntbox.clear();
	await myIntbox.pressSequentially("+123");
	await blurField(myIntbox);
	await expect(myIntbox).not.toHaveValue("+123");
});
