import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3902Test.scala.
test("B85-ZK-3902", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button:eq(0)").click();

	await expect
		.poll(
			async () => {
				const popupTop = await measure(page.locator("zk=@popup"), "offsetTop");
				const liTop = await measure(page.locator("zk=@listitem"), "offsetTop");
				return popupTop > liTop;
			},
			{ message: "The popup offsetTop is wrong." },
		)
		.toBe(true);
});
