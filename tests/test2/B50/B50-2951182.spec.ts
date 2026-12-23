import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2951182Test.scala.
test("B50-2951182", async ({ page }) => {
	await runZTL(
		`<zk>
			<window id="testWindow" width="200px">
				If you can see the words, the bug is fixed.
				<button id="addBtn" label="Add" />
			</window>
			<zscript>
				testWindow.doHighlighted();
				testWindow.getFellow("addBtn").visible = false;

			</zscript>


		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await expect(page.locator("zk=$testWindow")).toBeVisible();
});
