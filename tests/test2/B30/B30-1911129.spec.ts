import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1911129Test.scala.
test("B30-1911129", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Menuseparator's background should be shown.</n:p>
			<window title="Menu Demo" border="normal">
				<menubar id="menubar">
					<menu label="File" id="fm">
						<menupopup>
							<menuitem label="New" onClick="alert(self.label)"/>
							<menuitem label="Open" onClick="alert(self.label)"/>
							<menuitem label="Save" onClick="alert(self.label)"/>
							<menuseparator id="ms" />
							<menuitem label="Exit" onClick="alert(self.label)"/>
						</menupopup>
					</menu>
					<menu label="Help">
						<menupopup>
							<menuitem label="Index" onClick="alert(self.label)"/><menuseparator/>
							<menu label="About">
								<menupopup>
									<menuitem label="About ZK" onClick="alert(self.label)"/>
									<menuitem label="About Potix" onClick="alert(self.label)"/>
								</menupopup>
							</menu>
						</menupopup>
					</menu>
				</menubar>
			</window>

		</zk>`,
	);
	// File Menu
	const file = page.locator("zk=$fm");
	await file.click();

	// Menu separator
	const ms = page.locator("zk=$ms");

	await expect(prop(ms, "offsetWidth"), "the menuseparator should span the menupopup").toBeGreaterThan(0);
	await expect(prop(ms, "offsetHeight"), "the menuseparator should show").toBeGreaterThan(0);
});
