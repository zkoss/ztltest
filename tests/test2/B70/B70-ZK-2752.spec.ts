import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2752Test.scala.
test("B70-ZK-2752", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=@grid @row:first")).toBeHidden();
	const label = page.locator("zk=@grid @row:last @label");
	const textbox = page.locator("zk=@grid @row:last @textbox");
	await expect
		.poll(async () => (await measure(label, "outerHeight")) < (await measure(textbox, "outerHeight")))
		.toBe(true);
});
