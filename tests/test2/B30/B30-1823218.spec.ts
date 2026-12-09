import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823218Test.scala.
test("B30-1823218", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=$tree");
	const body = tree.locator("zkn=body"); // its scrolling area
	const head = tree.locator("zkn=head"); // its header

	const bodyTop = await measure(body, "offsetTop");
	const headBottom = (await measure(head, "offsetTop")) + (await measure(head, "height"));
	await expectEqualWithin(bodyTop, headBottom, 1);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@treecols")).toHaveCount(0); // the click's change has arrived
	await expectEqualWithin(measure(tree, "width"), measure(body, "outerWidth"), 1);
	await expectEqualWithin(measure(tree, "height"), measure(body, "outerHeight"), 1);
});
