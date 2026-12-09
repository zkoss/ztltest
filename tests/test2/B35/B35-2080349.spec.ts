import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2080349Test.scala.
test("B35-2080349", async ({ page }) => {
	await runZTL(
		`<window>
			Clicks the following button, then a menu shall be popped up.
			<separator/>
			<button label="popup" popup="editPopup"/>
			<menupopup id="editPopup">
				<menuitem label="Undo"/>
				<menuitem label="Redo"/>
				<menu label="Sort">
					<menupopup>
						<menuitem label="Sort by Name" autocheck="true"/>
						<menuitem label="Sort by Date" autocheck="true"/>
					</menupopup>
				</menu>
			</menupopup>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-menupopup").first()).toBeAttached();
});
