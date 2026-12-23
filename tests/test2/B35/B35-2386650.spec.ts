import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2386650Test.scala.
test("B35-2386650", async ({ page }) => {
	await runZTL(
		`<zk>
			<tabbox id='tbStats'>
			</tabbox>
			<button label="Click me once if no error, that is correct" onClick="InitTabbox(); self.disabled = true"/>
			<zscript>
				public void InitTabbox ()
				{
					Tabs tabs = new Tabs ();
					Tabpanels tps = new Tabpanels ();
					Tab t = new Tab ("Tab1");
					t.setAttribute ("code","ShenZhen");
					t.setAttribute ("name", "new Tab");
					tabs.appendChild (t);
					tbStats.appendChild (tabs);
				}
				//InitTabbox ();
			</zscript>
		</zk>`,
	);
	const button = page.locator("zk=@button");
	await button.click();
	await expect(button).toBeDisabled(); // the click's change has arrived
	// NullPointerException
	await expect(page.locator("zk=@window")).toHaveCount(0);
});
