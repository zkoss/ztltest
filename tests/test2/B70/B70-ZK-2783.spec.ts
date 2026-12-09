import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2783Test.scala.
test("B70-ZK-2783", async ({ page }) => {
	await runZTL();
	// open to check items number
	const combobox = page.locator("zk=@combobox");
	await evaluateWidget(combobox, (w) => w.open()); // to show popu first so we can find comboitem in zkmax
	await waitResponse(); // the slide-down leaves no mark when it ends, and the measures below need it done
	const comboitems = page.locator("zk=@comboitem");
	const textItemHeight = (await comboitems.nth(1).boundingBox())!.height;
	await expect
		.poll(async () => Math.abs((await comboitems.nth(0).boundingBox())!.height - textItemHeight), {
			message: "the empty comboitem should be as tall as a comboitem with text",
		})
		.toBeLessThanOrEqual(3);
});
