import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2990659Test.scala.
test("B50-2990659", async ({ page }) => {
	await runZTL(`<decimalbox id="db" format="R ##,###,###,###.00"/>`);
	const db = page.locator("zk=$db");
	await db.pressSequentially("1111");
	await blurField(db);
	await expect(db).toHaveValue("R 1,111.00");
});
