import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1893575Test.scala.
test("B30-1893575", async ({ page }) => {
	await runZTL(
		`<window id="w" mode="modal" xmlns:n="http://www.zkoss.org/2005/zk/native" width="500px">
			<n:p>Please click the "female" radio, and then click the "show" button, and then you should see that only "female" is checked. (Only IE)</n:p>
			<radiogroup id="radiochoice">
				<radio id="male1" label="male" checked="true" />
				<radio id="female" label="female" />
			</radiogroup>
			<button label="show">
				<attribute name="onClick">
					new Label("Test").page = w.page;
				</attribute>
			</button>
		</window>`,
	);
	const f = page.locator("zk=$female").locator("zkn=real"); // its input
	const m = page.locator("zk=$male1").locator("zkn=real"); // its input

	// Click 'female' radio
	await f.click();

	// Verify male not checked and female checked
	await expect(f).toBeChecked();
	await expect(m).not.toBeChecked();

	// Click 'show' button
	await page.locator("zk=@button:eq(0)").click();
	await expect(page.locator("zk=@label")).toHaveText("Test"); // the click's change has arrived

	// Verify male not checked and female checked
	await expect(f).toBeChecked();
	await expect(m).not.toBeChecked();
});
