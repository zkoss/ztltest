import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1760140Test.scala.
test("B30-1760140", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>I've tested and discover a bug in the comboitems when the combobox is
				placed inside an overlapped window.

				When you drag the overlapped window within your screen with the items of
				the combobox shown, these items remains in the same place instead of moving
				with the window.</n:p>
			<window id="win" mode="overlapped" border="normal" width="350px"
				sizable="true">
				<caption label="Hi there!"/>
				<combobox id="cb">
					<comboitem label="Simple and Rich"/>
					<comboitem label="Cool!"/>
					<comboitem label="Thumbs Up!"/>
				</combobox>
			</window>
		</zk>`,
	);
	const cb = page.locator("zk=$cb");
	const pp = cb.locator("zkn=pp"); // its popup
	await cb.locator("zkn=btn").click(); // its drop-down button
	await expect(pp).toBeVisible();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a press elsewhere during it can be lost
	// the window's title bar
	await dragdropTo(page.locator("zk=@window").locator("zkn=cap"), { x: 10, y: 10 }, { x: 160, y: 160 });
	await expect(pp).toBeHidden();
});
