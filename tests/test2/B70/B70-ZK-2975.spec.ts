import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2975Test.scala.
test("B70-ZK-2975", async ({ page }) => {
	await runZTL();
	const dateboxInput = page.locator("zk=.z-datebox-input");
	await dateboxInput.fill("mars 2015");
	await blurField(dateboxInput);

	await waitResponse(); // the check below must see the reply

	await expect(page.locator("zk=.z-errorbox")).toBeHidden();
});
