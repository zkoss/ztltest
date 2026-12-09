import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_FormDirtyTest.scala.
test("Z60-FormDirty", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/form-dirty.zul"/>`);
	const type = async (n: Locator, input: string) => {
		await n.clear();
		await n.pressSequentially(input);
		await blurField(n);
	};
	const dirty = page.locator("zk=$dirty");
	const l1 = page.locator("zk=$l1");
	const t1 = page.locator("zk=$t1");
	const msg = page.locator("zk=$msg");

	await expect(dirty).toHaveText("false");
	await expect(l1).toHaveText("Dennis");

	await type(t1, "X");
	await expect(dirty).toHaveText("true");
	await expect(l1).toHaveText("X");

	await type(t1, "Dennis");
	await expect(l1).toHaveText("Dennis"); // the new name has arrived
	// since ZK 8.0.2, once the value changed, it would become dirty.
	await expect(dirty).toHaveText("true");
	await expect(l1).toHaveText("Dennis");

	await type(t1, "Y");
	await expect(l1).toHaveText("Y"); // the new name has arrived
	await expect(dirty).toHaveText("true");
	await expect(l1).toHaveText("Y");

	await page.locator("zk=$btn2").click();
	await expect(msg).toHaveText("old-name Dennis");

	await page.locator("zk=$btn1").click();
	await expect(msg).toHaveText("saved Y");

	await page.locator("zk=$btn2").click();
	await expect(msg).toHaveText("old-name Y");
	await expect(dirty).toHaveText("false");
	await expect(l1).toHaveText("Y");
});
