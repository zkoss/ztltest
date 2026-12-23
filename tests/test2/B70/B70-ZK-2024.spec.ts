import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2024Test.scala.
test("B70-ZK-2024", async ({ page }) => {
	await runZTL();
	const inp = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await inp.pressSequentially("se");
	await inp.press("Tab");
	await expect(page.locator("zk=@cell @label")).toHaveText("Sverige"); // the Tab's change has arrived

	await expect(inp, "the value should show 'SE'.").toHaveValue("SE");
	await expect(
		page.locator("zk=.z-label:contains(Sverige)").first(),
		"the label should show 'Sverige'",
	).toBeAttached();
});
