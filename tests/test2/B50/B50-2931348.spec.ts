import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2931348Test.scala.
test("B50-2931348", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Click this <button label="Set Iframe Name" onClick='iframe1.setName("iframe1")'></button>, if popup a error message box, it's wrong
			<separator height="20px"/>
			<iframe id="iframe1"/>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
});
