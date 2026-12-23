import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1612Test.scala.
test("B65-ZK-1612", async ({ page }) => {
	await runZTL();
	const img = page.locator("zk=img[src*=button]");

	await img.click();
	await expect(page.locator("zk=.z-messagebox-window"), "You should see a dialog").toHaveCount(1);

	await page.locator("zk=.z-button").click(); // the dialog's OK button

	const header = page.locator("zk=.z-panel-header:eq(1)"); // the right side panel's title bar
	const headerText = await header.textContent();

	const position = { x: 2, y: 2 };
	const target = page.locator("zk=.z-panel-body:eq(1)"); // the right side panel's body
	await img.dragTo(target, { targetPosition: position });

	await expect(header, "You should see the title of the right side panel is changed.").not.toHaveText(headerText!);
});
