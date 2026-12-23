import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3035897Test.scala.
test("B50-3035897", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[<ol>
				<li>type or paste '100%', it shall become to '1'</li>
			</ol>
			]]></html>
			<textbox value="100%" />
			<longbox/>
		</window>`,
	);
	const longbox = page.locator("zk=@longbox");
	await longbox.pressSequentially("100%");
	await blurField(longbox);
	await expect(longbox).toHaveValue("1");
});
