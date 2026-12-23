import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2341Test.scala.
test("B70-ZK-2341", async ({ page }) => {
	await runZTL();
	const left = await measure(page.locator("zk=@cardlayout").first(), "offsetLeft"); // the outer cardlayout
	const buttons = page.locator("zk=@button");
	// the box around the card with this label
	const cardOf = (label: string) =>
		page.locator(`zk=span:contains(${label})`).locator("xpath=ancestor::table[1]/..");

	await buttons.nth(1).click(); // "page 2"
	await expectEqualWithin(measure(cardOf("this is page 2-1"), "offsetLeft"), left, 10);

	await buttons.nth(2).click(); // "page 3"
	await expect(cardOf("this is page 3-1")).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(measure(cardOf("this is page 3-1"), "offsetLeft"), left, 10);

	await buttons.nth(3).click(); // "page 4"
	await expect(cardOf("this is page 4-1")).toBeVisible(); // the click's change has arrived
	await expectEqualWithin(measure(cardOf("this is page 4-1"), "offsetLeft"), left, 10);
});
