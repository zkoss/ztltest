import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3087421Test.scala.
test("B50-3087421", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=$btn");
	const btn1 = page.locator("zk=$btn1");
	const log = getZKLog();
	await expect(btn).toBeEnabled();
	await btn.dblclick();
	await expect(log).toBe("disabled:false");
	await expect(btn).toBeEnabled({ timeout: 10_000 });

	await closeZKLog();
	await expect(btn1).not.toHaveAttribute("disabled");
	await btn1.dblclick();
	await expect(log).toBe("disabled:false");
	await expect(btn1).not.toHaveAttribute("disabled", { timeout: 10_000 });
});
