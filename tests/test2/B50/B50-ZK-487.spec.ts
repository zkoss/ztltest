import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_487Test.scala.
test("B50-ZK-487", async ({ page }) => {
	await runZTL();
	const gb1 = page.locator("zk=$gb1");
	const gb2 = page.locator("zk=$gb2");
	await gb1.locator("zk=.z-caption").click();
	await gb2.locator("zk=.z-caption").click();
	await waitResponse(); // the checks below must see the slides' end and the replies
	await expect(measure(gb1, "outerHeight"), "Height should be 200").toBe(200);
	await expect(measure(gb2, "outerHeight"), "Height should be 200").toBe(200);
});
