import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2916148Test.scala.
test("B50-2916148", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			Please focus in and out, and click the close sign (X), the errorbox should
			be closed.
			<textbox id="tb" constraint="no empty"/>
		</zk>`,
	);
	const tb = page.locator("zk=$tb");
	const eb = page.locator("zk=.z-errorbox");
	const cls = eb.locator("zkn=cls"); // its close button
	await tb.focus();
	await blurField(tb);
	await expect(eb).toHaveCount(1);
	await cls.click();
	if (await eb.count()) await cls.click(); // selenium issue
	await expect(eb).toHaveCount(0);
});
