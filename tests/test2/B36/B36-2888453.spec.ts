import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2888453Test.scala.
test("B36-2888453", async ({ page }) => {
	await runZTL(
		`<window id="win" title="Bug in IE">
			please click the close button, and no JavaScript error is correct. (IE only)
			<textbox constraint="no empty" focus="true"/>
			<button label="close" forward="onClose"/>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$win")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
