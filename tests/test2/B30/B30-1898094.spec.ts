import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1898094Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
test("B30-1898094", async ({ page }) => {
	await runZTL(
		`<zk>
			If you see the focus be at the textbox (rather than button), It is fixed.
			<window title="Test Popup Focus" mode="popup" width="300px" >
				<button label="Button"/>
				<textbox onCreate="self.focus()"/>
			</window>
		</zk>`,
	);
	await expect(page.locator("zk=@textbox")).toBeFocused();
	await expect(page.locator("zk=@button")).not.toBeFocused();
});
