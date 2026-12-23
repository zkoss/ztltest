import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1218Test.scala.
test("B65-ZK-1218", async ({ page }) => {
	await runZTL();
	const doublebox = page.locator("zk=.z-doublebox");
	const doublespinner = page.locator("zk=.z-doublespinner-input");

	await doublebox.click();
	await doublebox.pressSequentially("1.224323423452352345345345634534634634");
	await blurField(doublebox);
	await expect(page.locator("zk=.z-errorbox:eq(0)")).toHaveCount(1);

	await doublespinner.click();
	await doublespinner.pressSequentially("1.224323423452352345345345634534634634");
	await blurField(doublespinner);
	await expect(page.locator("zk=.z-errorbox:eq(1)")).toHaveCount(1);
});
