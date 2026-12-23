import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3844Test.scala.
test("F85-ZK-3844", async ({ page }) => {
	await runZTL();
	for (let i = 1; i <= 4; i++) {
		const icon = page.locator(`zk=@button:eq(${i - 1}) i`);
		await expect(measure(icon, "width"), `button ${i} icon missing`).toBeGreaterThan(0);
	}
	// For Screen Reader
	await expect(page.locator("zk=@label:contains(6. The following)")).toBeVisible();
});
