import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1053Test.scala.
test("B60-ZK-1053", async ({ page }) => {
	await runZTL();
	const msg = page.locator("zk=$msg");
	const sbx = page.locator("zk=@selectbox");
	const cbx = page.locator("zk=@chosenbox");
	const btn = page.locator("zk=@button");
	await sbx.click();
	await expect(prop(msg, "innerHTML"), "You should see the msg become 'msg: Selectbox onFocus'").toContain(
		"msg: Selectbox onFocus",
	);
	await btn.click();
	await expect(prop(msg, "innerHTML"), "You should see the msg become 'msg: Selectbox onBlur'").toContain(
		"msg: Selectbox onBlur",
	);
	await cbx.click();
	await expect(prop(msg, "innerHTML"), "You should see the msg become 'msg: Chosenbox onFocus'").toContain(
		"msg: Chosenbox onFocus",
	);
	await btn.click();
	await expect(prop(msg, "innerHTML"), "You should see the msg become 'msg: Chosenbox onBlur'").toContain(
		"msg: Chosenbox onBlur",
	);
});
