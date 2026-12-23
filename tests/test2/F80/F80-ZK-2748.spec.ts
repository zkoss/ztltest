import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F80/F80_ZK_2748Test.scala.
test("F80-ZK-2748", async ({ page }) => {
	await runZTL();
	const labels = page.locator("zk=@label"); // the instructions, "aaa" and "bbb"
	await expect
		.poll(async () => {
			const lb1 = await prop(labels.nth(1), "offsetTop");
			const lb2 = await prop(labels.nth(2), "offsetTop");
			return lb1 === lb2;
		})
		.toBe(true);
});
