import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2928044Test.scala.
test("B50-2928044", async ({ page }) => {
	await runZTL(
		`<zk>
			You can not type the words more than 3.
			<textbox id="txt"  maxlength="3"/>
		</zk>`,
	);
	const txt = page.locator("zk=$txt");
	await txt.focus();
	await txt.pressSequentially("AAAA");
	await blurField(txt);
	await expect(txt).not.toHaveValue(/AAAA/);
});
