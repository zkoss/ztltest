import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_831Test.scala.
test("B50-ZK-831", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="Spinner" border="normal">
				1. Please type the number to the input element - "12345678910"
				<separator/>
				2. You should see an error message like "Out of range..."
				<spinner id="spinner"/>
				<button label="show" onClick='alert("" + spinner.getValue())'/>
			</window>
		</zk>`,
	);
	const textbox = page.locator("zk=.z-spinner").locator("zkn=real"); // its input
	await textbox.pressSequentially("12345678910");
	await blurField(textbox);
	await expect(page.locator("zk=.z-errorbox"), "should see an error message").toHaveCount(1);
});
