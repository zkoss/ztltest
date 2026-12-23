import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3013538Test.scala.
test("B50-3013538", async ({ page }) => {
	await runZTL(
		`<zk>
			Click the button, if doesn't show error message below, it's correct
			<div></div>
			<button id="btn" label="Reload Message">
				<attribute name="onClick">
					try {
						Clients.reloadMessages(null);
					} catch (Exception e) {
						msg.setValue(e.getMessage());
					}
				</attribute>
			</button>
			<label id="msg" style="color: red;"></label>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=$msg")).toHaveText("");
});
