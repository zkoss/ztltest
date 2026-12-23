import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1182Test.scala.
test("B60-ZK-1182", async ({ page }) => {
	await runZTL(
		`<zk>
			Please type some words in the textbox and blur it, you should see a dialog with "org.zkoss.zk.ui.event.StubEvent:onStub"
			<textbox stubonly="true" onChange='alert(event.getClass().getName()+":"+event.getName())'/>
		</zk>`,
	);
	const textbox = page.locator("zk=.z-textbox");
	await textbox.focus();
	await textbox.pressSequentially("123");
	await blurField(textbox);
	await expect(
		page.locator("zk=.z-messagebox-window .z-label"),
		"should see a dialog with 'org.zkoss.zk.ui.event.StubEvent:onStub'",
	).toHaveText("org.zkoss.zk.ui.event.StubEvent:onStub");
});
