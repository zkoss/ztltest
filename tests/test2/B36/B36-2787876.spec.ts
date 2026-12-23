import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2787876Test.scala.
test("B36-2787876", async ({ page }) => {
	await runZTL(
		`<zk>
			Please type the word '-' and then focus out the box, you should see a warning box.
			<textbox id="txt_test" constraint="/[a-z\\\\]*/, server"></textbox>
		</zk>`,
	);
	const txt_test = page.locator("zk=$txt_test");
	await txt_test.pressSequentially("-");
	await blurField(txt_test);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
