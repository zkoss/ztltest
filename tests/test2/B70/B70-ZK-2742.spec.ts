import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2742Test.scala.
test("B70-ZK-2742", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-combobox-button").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measures below need it done
	const cb = page.locator("zk=.z-combobox");
	const cbpp = page.locator("zk=.z-combobox-popup:eq(0)");
	const cbBox = (await cb.boundingBox())!;
	const cbBottom = cbBox.y + cbBox.height;
	await expect
		.poll(async () => Math.abs((await cbpp.boundingBox())!.y - cbBottom), {
			message: "the popup should open right below the combobox",
		})
		.toBeLessThanOrEqual(1);
});
