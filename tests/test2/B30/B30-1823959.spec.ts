import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823959Test.scala.
test("B30-1823959", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="http://www.w3.org/1999/xhtml">
			<h:h3> [ 1823959 ] Grid failed to re-sync model (Opera/IE/IE7)</h:h3>
			<h:pre>
          In IE/IE7/Opera, JavaScript error when re-sync model multiple times.
(If you cannot see any JavaScript error, the bug is fixed)
        </h:pre>
			<zscript>
				ListModel strset = new org.zkoss.zktest.test2.grid.FakeListModel(1);
			</zscript>
			<vbox>
				<button label="Resync Model" onClick="strset.invalidate()"/>
				<grid model="\${strset}">
					<columns sizable="true">
						<column label="Type"/>
					</columns>
				</grid>
			</vbox>
		</zk>`,
	);
	// Click the button
	await page.locator("zk=@button").click();

	// Verify there is no javascript error
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
