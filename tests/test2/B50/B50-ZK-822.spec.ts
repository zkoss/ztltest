import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_822Test.scala.
test("B50-ZK-822", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				EventQueue que = EventQueues.lookup("iframe", "group", true);
				void publish(){
					String text = tbx.getValue();
					que.publish(new Event("onGroupTest", null, text));
				}
			</zscript>
			<vlayout>
				<div>
					Please type some words into the textbox and press ENTER.
					Then, if there is no exception, it is correct.
					<textbox id="tbx" onChange="publish()" onOK="publish()"/>
				</div>
				<iframe width="400px" height="600px" src="test2/B50-ZK-822-iframe.zul"/>
			</vlayout>
		</zk>`,
	);
	const textbox = page.locator("zk=.z-textbox:eq(0)");
	await textbox.pressSequentially("123");
	await textbox.press("Enter");
	await blurField(textbox);
	await waitResponse(); // the check below must see the replies
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);
});
