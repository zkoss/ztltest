import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1826Test.scala.
test("B70-ZK-1826", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				Resize the window and then click the button, the width and height should
				not change.
			</div>
			<window id="win" title="orig" border="normal" mode="overlapped"
				sizable="true" width="200px">
				<button style="float:right" label="set title to ZK" onClick='win.setTitle("ZK");' />
			</window>
		</zk>`,
	);
	const src = page.locator("zk=.z-window");
	const cap = src.locator("zkn=cap"); // its title bar
	await dragdropTo(src, { x: 2, y: 2 }, { x: 2, y: 4 });
	await waitResponse(); // the measures below must see the resize's reply

	const h = await measure(src, "height");
	const w = await measure(src, "width");

	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	await page.locator("zk=.z-button").click();
	await expect(cap).toHaveText("ZK"); // the click's change has arrived

	await expect(measure(src, "height"), "the width and height should not change.").toBe(h);
	await expect(measure(src, "width"), "the width and height should not change.").toBe(w);
});
