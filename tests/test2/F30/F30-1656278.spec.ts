import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1656278Test.scala.
test("F30-1656278", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:h2>[ 1656278 ] Menuitem enabled/disabled support</n:h2>
			<n:ol>
				<n:li>click "File" then you will see the "Open" item to be disabled and cannot be clicked</n:li>
				<n:li>Try to enable it and click on it, it should show alert message</n:li>
			</n:ol>
			<menubar id="menubar">
				<menu id="menu" label="File">
					<menupopup>
						<menuitem label="New" autocheck="true" />
						<menuitem id="menuitem" label="Open" autocheck="true"
							onClick="alert(self.label)" disabled="true" />
						<menuitem label="Save" />
						<menuseparator />
						<menuitem id="menuitem1" label="Disable Open" onClick="open.disabled=true"/>
						<menuitem label="Enable Open" onClick="open.disabled=false"/>
						<menuitem label="Exit" />
					</menupopup>
				</menu>
				<menu id="menu2" label="Help">
					<menupopup>
						<menuitem label="Index" />
						<menu id="menu3" label="About">
							<menupopup>
								<menuitem id="menuitem2" disabled="true" label="About ZK"
									onClick="alert(self.label)" />
								<menuitem label="About Potix" onClick="alert(self.label)" />
							</menupopup>
						</menu>
					</menupopup>
				</menu>
			</menubar>
		</zk>`,
	);
	const menuitem2 = page.locator("zk=$menuitem2");
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await page.locator("zk=$menu").click();
	await page.locator("zk=$menuitem").click();
	await waitResponse(); // the check below must see any reply to the click
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await page.locator("zk=$menuitem1").click();
	await page.locator("zk=$menu2").click();
	await page.locator("zk=$menu3").click();
	await menuitem2.click();
	await waitResponse(); // the check below must see any reply to the click
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await nextSibling(menuitem2).click();
	await expect(page.locator("zk=@window")).toHaveCount(1);
});
