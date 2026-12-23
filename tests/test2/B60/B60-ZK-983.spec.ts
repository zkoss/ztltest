import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_983Test.scala.
test("B60-ZK-983", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Click the 'detach' button, you should not see any error.</div>
			<combobutton id="cb" label="Combobutton" />
			<button id="btn" label="detach" onClick='cb.detach()' />
		</zk>`,
	);
	const cb = page.locator("zk=$cb");
	await page.locator("zk=$btn").click();
	await expect(cb).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error"), "Should no js error").toHaveCount(0);
	await expect(page.locator("#zk_err"), "Should no js error").toHaveCount(0);
	await expect(cb, "Combobutton should be detached.").toHaveCount(0);
});
