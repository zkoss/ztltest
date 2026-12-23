import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2148979Test.scala.
test("B35-2148979", async ({ page }) => {
	await runZTL(
		`<window border="normal" width="350px" sizable="true" minimizable="true"
			maximizable="true" closable="true">
			<caption image="/test2/img/inet.png"
				label="You should see three tool icons here" />
		</window>`,
	);
	const win = page.locator("zk=@window");
	await expect(page.locator("zk=.z-window-icon")).toHaveCount(3);
	await expect(win.locator("zkn=max")).toBeVisible(); // its maximize button
	await expect(win.locator("zkn=min")).toBeVisible(); // its minimize button
	await expect(win.locator("zkn=close")).toBeVisible(); // its close button
});
