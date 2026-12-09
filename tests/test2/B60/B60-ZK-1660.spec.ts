import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1660Test.scala.
test("B60-ZK-1660", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import java.util.*;
				import org.zkoss.zul.*;
				public class Shop {
					private Integer id;
					private String nameShop;

					public Shop(Integer id, String nameShop) {
						this.id = id;
						this.nameShop = nameShop;
					}
					public Integer getId() {
						return id;
					}
					public String getNameShop() {
						return nameShop;
					}
					public String toString() {
						return nameShop;
					}
				}
				List listShop = new ArrayList();
				for (int i = 0; i < 5; i++)
					listShop.add(new Shop(i, "SHOP - " + i));

				ListModelList model = new ListModelList(listShop);
			]]></zscript>
			<window title="Chosen Box" border="normal">
				<label multiline="true">
		1. Type "S" in the chosenbox and select "SHOP - 0".
		2. Click "test" button, should see "SHOP - 0" still remain in chosenbox.
		</label>
				<chosenbox id="cb" model="\${model}" width="400px" noResultsText="No such item - {0}"></chosenbox>
				<button label="test" onClick="alert(cb.getSelectedObjects())" />
			</window>
		</zk>`,
	);
	const chosenbox = page.locator("zk=.z-chosenbox").locator("zkn=inp"); // its input
	await chosenbox.pressSequentially("S");
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-chosenbox-option:eq(0)").click(); // "SHOP - 0"

	await page.locator("zk=.z-button:contains(test)").click();

	const win = page.locator("zk=.z-messagebox-window");
	await win.locator("zk=.z-button").first().click(); // its OK button
	await expect(win).toHaveCount(0); // the Messagebox has closed

	await expect(
		page.locator("zk=.z-chosenbox-item:contains(SHOP - 0)"),
		"should see 'SHOP - 0' still remain in chosenbox.",
	).toHaveCount(1);
});
