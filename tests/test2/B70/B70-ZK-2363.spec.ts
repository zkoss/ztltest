import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2363Test.scala.
test("B70-ZK-2363", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<zk>
			<div>
				Maximize the window and restore it, you should be able to resize the window without any error
			</div>
			<window title="Test Max" border="normal" position="center" sizable="true" maximizable="true" minimizable="true" closable="true" width="488px">
				<menubar>
					<menu label="File" >
						<menupopup>
							<menu label="Test"></menu>
						</menupopup>
					</menu>
				</menubar>
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-window-maximize").click();
	await page.locator("zk=.z-window-maximized").click();
	const win = page.locator("zk=@window");
	const width = await measure(win, "width");
	await dragdropTo(win, { x: 0, y: 20 }, { x: 50, y: 20 });
	await expect(measure(win, "width")).not.toBe(width); // the drag's change has arrived
	await expect(page.locator("zk=.z-error"), "you shouldn't see any js error.").toHaveCount(0);
});
