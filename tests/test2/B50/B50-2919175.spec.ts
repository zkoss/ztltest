import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2919175Test.scala.
test("B50-2919175", async ({ page }) => {
	await runZTL(
		`<zk>
			1. select Cool!
			<separator/>
			2. type abc into combobox
			<separator/>
			3. tab away
			<separator/>
			4. It should not complain "This field should not be empty ...."
			<combobox constraint="no empty">
				<comboitem label="Simple and Rich" />
				<comboitem label="Cool!" />
				<comboitem label="Thumbs Up!" />
			</combobox>
		</zk>`,
	);
	const combobox = page.locator("zk=.z-combobox");
	const real = combobox.locator("zkn=real"); // its input
	await combobox.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator('zk=@comboitem[label="Cool!"]').click();
	await real.pressSequentially("abc");
	await blurField(real);
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
});
