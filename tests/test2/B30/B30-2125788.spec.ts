import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2125788Test.scala.
test("B30-2125788", async ({ page }) => {
	await runZTL(
		`<window>
			<window id="win" title="My First Window" border="normal" width="200px" closable="true">
				Hello, World!
				<button label="2. Click Me" onClick='win.setTitle("If the window is in front of the mask, that is correct!")'/>
			</window>
			<button label="1. Click ME First!" onClick="win.doHighlighted()"/>
		</window>`,
	);
	const win = page.locator("zk=$win");
	const mask = page.locator("zk=.z-modal-mask");

	// Click on first button
	await page.locator("zk=@button:eq(1)").click(); // "1. Click ME First!"
	await expect(mask).toBeVisible(); // the click's change has arrived

	// Click on second button
	await page.locator("zk=@button:eq(0)").click(); // "2. Click Me"
	await expect(win).toContainText("that is correct!"); // the click's change has arrived

	// Record the z-index of the mask and the highlighted window
	await expect
		.poll(async () => (await prop(win, "style.zIndex")) >= (await prop(mask, "style.zIndex")), {
			message: "The z-index of the window should be greater than or equal to the z-index of the mask",
		})
		.toBe(true);
});
