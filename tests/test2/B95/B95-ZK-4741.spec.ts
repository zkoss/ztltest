import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B95/B95_ZK_4741Test.scala.
test("B95-ZK-4741", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=@tree");
	await tree.hover();
	await page.mouse.wheel(0, 10000);
	await expect(page.locator("zk=.z-treerow:contains(root.0)")).toHaveCount(0); // the scrolled-to rows have arrived

	await tree.click(); // to select an item
	await page.locator("zk=@button").click();
	await waitResponse(); // the Tree sizes its padding after the reply, and the measures below need it done
	const body = tree.locator("zkn=body"); // its scrolling area
	const tpad = tree.locator("zkn=tpad"); // the space kept for the rows above the rendered ones
	const cave = tree.locator("zkn=cave"); // the rendered rows
	const bpad = tree.locator("zkn=bpad"); // the space kept for the rows below the rendered ones
	const rowsHeight =
		(await measure(tpad, "height")) + (await measure(cave, "height")) + (await measure(bpad, "height"));
	await expectEqualWithin(measure(body, "scrollHeight"), rowsHeight, 2);
});
