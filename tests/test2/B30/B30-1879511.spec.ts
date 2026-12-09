import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1879511Test.scala.
test("B30-1879511", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>
				Please type some words into combobox, and then click its popup
				button, and then click the blank of the drop-down list and click
				the outside of the combobox. You should see the error message.
			</n:p>
			<combobox id="cb1" constraint="strict" />
		</zk>`,
	);
	const cb1 = page.locator("zk=$cb1");
	const real = cb1.locator("zkn=real"); // its input
	await real.click();
	await real.pressSequentially("zk");
	await cb1.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on the popup during it can be lost
	await cb1.locator("zkn=pp").click(); // its popup
	await blurField(real);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
