import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_444Test.scala.
test("B50-ZK-444", async ({ page }) => {
	await runZTL(
		`<zk>
			<toolbar>
				<toolbarbutton id="btn" label="click me" onClick='alert(componentScope.get("key"))' >
					<custom-attributes key="SomeValue" />
				</toolbarbutton>
			</toolbar>
			<div>
				Click on the Toolbarbutton. There should be a Messagebox and no javascript error.
			</div>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=.z-messagebox-window")).toHaveCount(1);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
