import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4015Test.scala.
test("B86-ZK-4015", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	const lastBandbox = page.locator("zk=@bandbox:last");
	await expect(lastBandbox).toBeVisible(); // the modal window has opened
	await page.mouse.wheel(0, 10000);
	await lastBandbox.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click elsewhere during it can be lost
	await expect(page.locator("zk=@bandpopup:visible")).toHaveCount(1);
	await page.locator("zk=@label:contains(*):last").click();
	await expect(page.locator("zk=@bandpopup:visible")).toHaveCount(0);
});
