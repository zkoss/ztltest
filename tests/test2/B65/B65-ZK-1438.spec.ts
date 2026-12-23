import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1438Test.scala.
test("B65-ZK-1438", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
                      1.when clicking send event, you should see only one message shows in listbox
	2.then use reload1 or reload 2 to reload the window, then clicking send event, you should see only one message shows in listbox1 and one in listbox2
	3.then, detach the window then clicking send event, you should see no message shows in listbox1 and 2
                    </label>
			<window id="win">
				<zscript>
					int count = 0;
				</zscript>
				<vlayout id="container">
					<window>
						<include id="inc" src="/test2/B65-ZK-1438-inner.zul" mode="instant"/>
					</window>
				</vlayout>
				<hlayout>
					<button label="reload 1" onClick='container.firstChild.firstChild.invalidate()'/>
					<button label="reload 2" onClick='container.firstChild.firstChild.src = "/test2/B65-ZK-1438-inner.zul?ts="+count++'/>
					<button label="sendEvent" onClick="sendEvent()"/>
				</hlayout>
				<hlayout>
					<button label="test clone" onClick='doClone()'/>
				</hlayout>
				<zscript><![CDATA[
					void sendEvent(){
						listbox1.getItems().clear();
						listbox2.getItems().clear();
						org.zkoss.zk.ui.event.EventQueues.lookup("myqueue").publish(new org.zkoss.zk.ui.event.Event("onMyEvent"));
					}

					void doClone(){
						org.zkoss.zk.ui.Component p2 = container.firstChild.clone();
						p2.title = p2.title +" "+count++;
						container.appendChild(p2);
					}


				]]></zscript>
				<vlayout>
					<listbox width="600px" id="listbox1"></listbox>
					<listbox width="600px" id="listbox2"></listbox>
				</vlayout>
			</window>
		</zk>`,
	);
	const sendEvent = page.locator("zk=@button:contains(sendEvent)");
	const cells1 = page.locator("zk=@listbox:eq(0) .z-listcell"); // listbox1's cells
	const cells2 = page.locator("zk=@listbox:eq(1) .z-listcell"); // listbox2's cells

	await sendEvent.click();

	await expect(cells1, "should see only one message shows in listbox").toHaveCount(1);
	await expect(cells2, "should see only one message shows in listbox").toHaveCount(1);

	await page.locator("zk=@button:contains(reload 1)").click();
	await sendEvent.click();
	await waitResponse(); // the checks below must see the reply
	await expect(cells1, "should see only one message shows in listbox1 and one in listbox2").toHaveCount(1);
	await expect(cells2, "should see only one message shows in listbox1 and one in listbox2").toHaveCount(1);

	const detach = page.locator("zk=@button:contains(detach)");
	await detach.click();
	await expect(detach).toHaveCount(0); // the click's change has arrived
	await sendEvent.click();
	await expect(cells1, "should see no message shows in listbox1 and 2").toHaveCount(0);
	await expect(cells2, "should see no message shows in listbox1 and 2").toHaveCount(0);
});
