import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1828044Test.scala.
test("B30-1828044", async ({ page }) => {
	await runZTL(
		`<window>
			When the header is invisible, the whole column should be disappeared.

			<grid>
				<columns id="cols">
					<column id="col1" label="Column1" width="20%"
						visible="false" />
					<column id="col2" label="Column2" width="80%" />
				</columns>
				<rows>
					<row>
						<label value="Row1" />
						<label value="Row2" />
					</row>

				</rows>
			</grid>
			<button label="visible"
				onClick='col1.visible = !col1.visible; col2.visible = !col2.visible;' />
			<button label="cols visible"
				onClick='cols.visible = !cols.visible;' />
		</window>`,
	);
	const visibleButton = page.locator("zk=@button:eq(0)"); // "visible"
	const colsVisibleButton = page.locator("zk=@button:eq(1)"); // "cols visible"
	const faker1 = page.locator("zk=$col1").locator("zkn=hdfaker"); // Column1's <col> in the header table
	const faker2 = page.locator("zk=$col2").locator("zkn=hdfaker"); // Column2's <col> in the header table

	await visibleButton.click();
	// col1 must be visible & col2 invisible
	await expect(faker1).not.toHaveAttribute("style", /collapse/);
	await expect(faker2).toHaveAttribute("style", /collapse/);

	await visibleButton.click();
	// col1 must be invisible & col2 visible
	await expect(faker2).not.toHaveAttribute("style", /collapse/);
	await expect(faker1).toHaveAttribute("style", /collapse/);

	await colsVisibleButton.click();
	// Header must be invisible & cols too
	await expect(page.locator("zk=$cols")).toBeHidden();

	await colsVisibleButton.click();
	// Cols must be visible
	await expect(page.locator("zk=$cols")).toBeVisible();
});
