import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_948Test.scala.
test("B60-ZK-948", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>1. Click on the 'Do modal' button.</div>
			<div>2. Check selectbox has data. Select some value. Close the window.</div>
			<div>3. Click on the 'Do modal' button again. Window should be displayed. Check selectbox has data and the selected value.</div>
			<div>4. Close the window.</div>
			<div>5. Click on the 'move to first window' button, the selectbox should appear after the 'Do modal' button.</div>
			<div>6. Check selectbox has data and the selected value.</div>
			<div>7. Click on the 'move to second window' button, the selectbox should appear below the 'Do modal' button.</div>
			<div>8. Check selectbox has data and the selected value.</div>
			<div>9. Click on the 'attach to page directly' button, the selectbox should appear after the 'attach to page directly' button.</div>
			<div>10. Check selectbox has data and the selected value.</div>
			<label id="lb1" value="lb1" />
			<zscript><![CDATA[
				//@IMPORT
				import org.zkoss.zk.ui.event.EventListener;
				//@DECLARATION
				Window win = null;
				Label lb2 = null;
				Selectbox selBox = null;
				public class MyListener implements EventListener{
					public void onEvent(Event evt) throws Exception{
						if (win == null) {
							String[] userName = { "Tony", "Ryan", "Jumper", "Wing", "Sam" };
							ListModelList model = new ListModelList(userName);
							selBox = new Selectbox();
							selBox.setModel(model);
							selBox.setId("sbx");
							lb2 = new Label();
							lb2.setId("lb2");
							lb2.setValue("lb2");
							win = new Window();
							win.setTitle("Hello!");
							win.setClosable(true);
							win.appendChild(lb2);
							win.appendChild(selBox);
						}

						win.setParent(mainWindow);
						win.doModal();
					}
				}
			]]></zscript>
			<window id="mainWindow">
				<button id="btn1">Do modal
					<attribute name="onCreate">
						self.addEventListener("onClick", new MyListener(){});
					</attribute>
				</button>
			</window>
			<window id="secondWindow">

			</window>
			<button id="btn2">move to modal window
				<attribute name="onClick">
					if (selBox != null) {
						selBox.setParent(win);
						lb2.setParent(win);
					}
				</attribute>
			</button>
			<button id="btn3">move to first window
				<attribute name="onClick">
					if (selBox != null)
						selBox.setParent(mainWindow);
				</attribute>
			</button>
			<button id="btn4">move to second window
				<attribute name="onClick">
					if (selBox != null)
						selBox.setParent(secondWindow);
				</attribute>
			</button>
			<button id="btn5">attach to page directly
				<attribute name="onClick">
					selBox.setParent(null);
					selBox.setPage(mainWindow.getPage());
				</attribute>
			</button>
		</zk>`,
	);
	const sbx = page.locator("zk=$sbx");
	const btn1 = page.locator("zk=$btn1");
	const close = page.locator("zk=.z-window-modal").locator("zkn=close"); // its close button
	const sbxInSecondWindow = page.locator("zk=$secondWindow").locator("zk=$sbx");

	async function checkSelbox() {
		await expect(sbx.locator("zk=option"), "Select box has items").toHaveCount(5);
	}

	await btn1.click();
	await sbx.selectOption({ label: "Tony" });
	await checkSelbox();
	await close.click();

	await btn1.click();
	await checkSelbox();
	await close.click();

	await page.locator("zk=$btn3").click();
	await checkSelbox();
	await page.locator("zk=$btn4").click();
	await expect(sbxInSecondWindow).toBeVisible(); // the click's change has arrived
	await checkSelbox();
	await page.locator("zk=$btn5").click();
	await expect(sbxInSecondWindow).toHaveCount(0); // the click's change has arrived
	await checkSelbox();
});
