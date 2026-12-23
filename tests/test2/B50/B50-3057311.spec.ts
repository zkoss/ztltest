import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3057311Test.scala.
test("B50-3057311", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Please select "ActionMovies" on the drop down list.
			<listbox id='categoryLstBox' mold="select" rows="1">
				<attribute name="onSelect">
					Messagebox.show("Press on either Yes or No is okay, and then focus into the listbox, you shouldn't see the dialog again!",
						"Confirmation Prompt",
						Messagebox.YES | Messagebox.NO,
						Messagebox.QUESTION,
						new org.zkoss.zk.ui.event.EventListener() {
							public void onEvent(Event evt) throws Exception{
								categoryLstBox.selectedIndex = 0;
							}//end onEvent()
						}//end EventListener instance
						);

				</attribute>
				<listitem label='Cartoons' value='C' selected='true'/>
				<listitem label='ActionMovies' value='A' />
			</listbox>
			<textbox focus="true"/>
		</zk>`,
	);
	const yes = page.locator("zk=.z-window-highlighted @button:eq(0)"); // the Messagebox's Yes button
	await page.locator("zk=$categoryLstBox").selectOption({ label: "ActionMovies" });
	await yes.click();
	await expect(page.locator("zk=.z-window-highlighted")).toHaveCount(0); // the Messagebox has closed
	await page.locator("zk=@textbox").focus();
	await expect(yes).toHaveCount(0);
});
