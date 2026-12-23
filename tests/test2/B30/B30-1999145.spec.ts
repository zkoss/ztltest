import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1999145Test.scala.
test("B30-1999145", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see the width of combobox is stretch to 100% with its button.
			<window border="normal">
				<combobox width="100%" >
					<comboitem label="Simple and Rich"/>
					<comboitem label="Cool!"/>
					<comboitem label="Thumbs Up!"/>
				</combobox>
			</window>
		</zk>`,
	);

	// Combo box
	const cb = page.locator("zk=@combobox:eq(0)");

	// Combo parent
	const parent = cb.locator("xpath=..");

	await expect
		.poll(async () => (await measure(cb, "outerWidth")) - (await measure(parent, "width")), {
			message: "the combobox should stretch to the full width of its parent",
		})
		.toBe(0);
});
