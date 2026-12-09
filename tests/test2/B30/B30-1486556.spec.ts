import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1486556Test.scala.
test("B30-1486556", async ({ page }) => {
	await runZTL();
	const tb = page.locator("zk=.z-textbox");
	await tb.focus();
	await blurField(tb);
	await expect(tb).toContainClass("z-textbox-invalid");
});
