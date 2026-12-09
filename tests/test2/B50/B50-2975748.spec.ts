import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2975748Test.scala.
test("B50-2975748", async ({ page }) => {
	await runZTL(
		`<zk>
			<button id="btn" popup="popup" onClick="" />
			<popup id="popup"/>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=$popup")).toHaveCount(1);
});
