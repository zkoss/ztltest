import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2780038Test.scala.
test("B36-2780038", async ({ page }) => {
	await runZTL(
		`<zk>
			Please check both images showing by pressing the two button.
			<button label="Zhtml click" onClick='org.zkoss.zul.Messagebox.show("are you sure to quit?","title",16|32,org.zkoss.zhtml.Messagebox.INFORMATION);'/>
			<button label="zul click" onClick='org.zkoss.zul.Messagebox.show("are you sure to quit?","title",16|32,org.zkoss.zul.Messagebox.INFORMATION);'/>
		</zk>`,
	);
	const msgbox = page.locator("zk=.z-mssagebox-window");
	const close = page.locator("zk=@window.z-window-highlighted").locator("zkn=close"); // the message box's close button
	await page.locator('zk=@button[label="Zhtml click"]').click();
	// all(), as getAttribute would wait for a match that may never come
	const zHtmlClass = await (await msgbox.all())[0]?.getAttribute("class");
	await close.click();
	await page.locator('zk=@button[label="zul click"]').click();
	const zulClass = await (await msgbox.all())[0]?.getAttribute("class");
	await close.click();
	expect(zulClass).toBe(zHtmlClass);
});
