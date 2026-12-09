import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2139542Test.scala.
test("B35-2139542", async ({ page }) => {
	await runZTL(
		`<hbox>
			<datebox id="db" />
			<button label="Click Me without error, that is correct!" onClick='db.setFormat("dd-MMM-yyyy")'/>
		</hbox>`,
	);
	const errorbox = page.locator("zk=.z-errorbox");
	await page.locator("zk=@button").click();
	await expect(errorbox).toHaveCount(0);
	await waitResponse(); // the click's reply rewrites the field, which would wipe typing made meanwhile
	const real = page.locator("zk=$db").locator("zkn=real"); // its input
	await real.focus();
	await real.pressSequentially("asd");
	await blurField(real);
	await expect(errorbox).toHaveCount(1);
});
