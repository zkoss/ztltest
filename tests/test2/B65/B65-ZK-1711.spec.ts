import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1711Test.scala.
test("B65-ZK-1711", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Click "invalidate" button.
	2. If drop-down list of "Chosenbox" and "Selectbox" is empty, it is a bug. 
	</label>
			<window id="win" width="100%">
				<zscript>
					ListModelList model = new ListModelList();
					model.add("test1");
					model.add("test2");
				</zscript>
				Chosen Box: <chosenbox id="chosenbox" width="100px" model="\${model}" />
				Select Box: <selectbox model="\${model}" />
				<button label="invalidate" onClick="win.invalidate()" />
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(invalidate)").click();
	await waitResponse(); // its reply redraws the window, which would lose a click made meanwhile

	await page.locator("zk=.z-chosenbox").click();
	await waitResponse(); // the checks below must see the reply
	const msg = "the drop-down list of 'Chosenbox' and 'Selectbox' should not be empty ";
	await expect(page.locator("zk=.z-chosenbox-option"), msg).toHaveCount(2);
	await expect(page.locator("zk=option"), msg).toHaveCount(2);
});
