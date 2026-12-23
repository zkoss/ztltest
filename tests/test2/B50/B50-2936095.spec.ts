import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2936095Test.scala.
test("B50-2936095", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click dropdown button, and then the listitem displays well.
			<combobox id='cb' onOpen='if(self.getItems().size()==0) if
				(event.isOpen()) GetTableNames()'/>
			<zscript>
				<![CDATA[
					public void GetTableNames ()
					{
						for (int i=1; i<=100; i++)
						{
							Comboitem ci = new Comboitem ("TableName" + i);
							cb.appendChild (ci);
						}
					}
				]]>
			</zscript>
		</zk>`,
	);
	await page.locator("zk=$cb").locator("zkn=btn").click(); // its drop-down button
	await expect(page.locator("zk=.z-combobox").locator("zkn=pp")).toHaveCount(1); // its popup
});
