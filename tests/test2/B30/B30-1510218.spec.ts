import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1510218Test.scala.
test("B30-1510218", async ({ page }) => {
	await runZTL(
		`<zk>
			<window id="win" title="root" border="normal">
				<zscript>
					void popup(){
						Window w=new Window();
						w.setId("inner1");
						w.setTitle("popup");
						w.setBorder("normal");
						w.setHeight("200px");
						w.setWidth("200px");
						w.setSizable(true);
						w.setStyle("overflow:visible;");
						w.setPage(page);
						w.appendChild(btn1);
						w.doPopup();
					}
					void overlapped(){
						Window w=new Window();
						w.setId("inner2");
						w.setTitle("oeverlapped");
						w.setSizable(true);
						w.setStyle("overflow:visible;");
						w.setHeight("200px");
						w.setWidth("200px");
						w.setBorder("normal");
						w.setPage(page);
						w.appendChild(btn2);
						w.doOverlapped();
					}
				</zscript>
				<button id="popup" label="popup" onClick="popup()"/>
				<button id="overlapped" label="overlapped" onClick="overlapped()"/>
				<button id="btn1" label="Btn1" onClick='alert("btn1 OK")'/>
				<button id="btn2" label="Btn2" onClick='alert("btn2 OK")'/>
			</window>
		</zk>`,
	);
	const inner1 = page.locator("zk=$inner1");
	const inner2 = page.locator("zk=$inner2");
	const alertClose = page.locator("zk=.z-window-highlighted").locator("zkn=close"); // the alert's close button
	// Test Popup
	await page.locator("zk=$popup").click();
	await inner1.click({ position: { x: 5, y: 5 } });
	await expect(inner1).toBeVisible();
	await page.locator("zk=$btn1").click();
	await expect(page.locator("zk=.z-messagebox > span")).toHaveText("btn1 OK");
	// here is clicking the alert
	// modify for compatiable event-thread enable/disable
	await alertClose.click();
	await expect(inner1).toBeHidden();
	// Test Overlapped
	await page.locator("zk=$overlapped").click();
	await inner2.click({ position: { x: 5, y: 5 } });
	await expect(inner2).toBeVisible();
	await page.locator("zk=$btn2").click();
	await expect(page.locator("zk=.z-messagebox > span")).toHaveText("btn2 OK");
	// here is clicking the alert
	// modify for compatiable event-thread enable/disable
	await alertClose.click();
	await expect(inner2).toBeVisible();
});
