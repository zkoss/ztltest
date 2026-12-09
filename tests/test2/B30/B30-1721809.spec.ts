import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1721809Test.scala.
test("B30-1721809", async ({ page }) => {
	await runZTL(
		`<window>
			button.onClick should always work.(Click more times)
			<separator />
			<button id="btn" label="test" onClick='Clients.log("click");' />
		</window>`,
	);
	for (let i = 1; i < 5; i++) {
		await page.locator("zk=@button").click();
		await expect(getZKLog()).toBe("click");
		await closeZKLog();
	}
});
