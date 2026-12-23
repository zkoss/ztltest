import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2906Test.scala.
test("B80-ZK-2906", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=.z-chosenbox-input");
	// click on chosenbox to focus
	await cb.click();

	// type the special characters that will be escaped
	await cb.pressSequentially("'`&<>\"");
	// a click elsewhere would close the popup before it shows the create message
	await blurField(cb);

	// check the content of the first item is '`&<>"'
	await expect(page.locator("zk=.z-chosenbox-empty span"), "expecting '`&<>\"").toHaveText(
		"Create new contact ''`&<>\"'",
	);
});
