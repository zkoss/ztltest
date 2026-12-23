import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2574Test.scala.
test("B70-ZK-2574", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=$btn");
	const btn2 = page.locator("zk=$btn2");
	const status = page.locator("zk=$status");
	await btn.click();
	await expect(prop(status, "innerHTML")).toBe("started");
	await expect(prop(status, "innerHTML"), { timeout: 4_000 }).toBe("finished");

	await btn2.click();
	await expect(prop(status, "innerHTML")).toBe("started");
	await expect(prop(status, "innerHTML"), { timeout: 4_000 }).toBe("finished");
});
