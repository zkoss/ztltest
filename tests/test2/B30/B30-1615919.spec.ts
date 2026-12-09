import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1615919Test.scala.
test("B30-1615919", async ({ page }) => {
	await runZTL(
		`<zk>
			Click <button id="btn" label="Create" onClick="create2()"/> to open a modal window
			and test if it is draggable.
			<zscript><![CDATA[
				public void create2() {
					final Window win = (Window) Executions.createComponentsDirectly(
					"<window border=\\"normal\\" closable=\\"true\\" width=\\"300px\\" title=\\"modal\\">"
					+"<listbox><listitem label=\\"a1\\"/></listbox></window>", null, null, null);
					win.doModal();
				}
			]]></zscript>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	const win = page.locator("zk=@window");
	const left = await css(win, "left");
	const top = await css(win, "top");
	await dragdropTo(win.locator("zkn=cap"), { x: 10, y: 10 }, { x: 160, y: 160 }); // the window's title bar
	await expect(win).not.toHaveCSS("left", left);
	await expect(win).not.toHaveCSS("top", top);
});
