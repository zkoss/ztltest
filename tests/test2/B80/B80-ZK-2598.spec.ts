import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2598Test.scala.
test("B80-ZK-2598", async ({ page }) => {
	await runZTL();
	const btns = page.locator("zk=.z-button");
	const message = page.locator("zk=.z-messagebox-window .z-label");
	const messageboxButton = page.locator("zk=.z-messagebox-button");
	await btns.nth(0).click();
	const result = await message.textContent();
	await messageboxButton.click();

	for (let index = 0; index <= 2; index++) {
		const btn = btns.nth(index);
		await btn.click();
		await expect(messageboxButton).toHaveCount(1);
		await expect(message).toHaveText(result!);
		await messageboxButton.click();
	}
});
