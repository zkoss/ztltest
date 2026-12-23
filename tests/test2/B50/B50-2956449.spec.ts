import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2956449Test.scala.
test("B50-2956449", async ({ page }) => {
	await runZTL();
	const tb = page.locator("zk=$tb");
	const l = page.locator("zk=$l");
	await tb.focus();
	await tb.press("ArrowUp");
	await expect(l).toHaveText("38");
	await tb.focus();
	await tb.press("ArrowDown");
	await expect(l).toHaveText("40");
});
