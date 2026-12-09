import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1881550Test.scala.
test("B30-1881550", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Error Stripe with Grid and Listbox in Modal Mode</n:p>
			<window title="Grid Demo" border="normal" width="360px" closable="true">
				<grid>
					<rows>
						<row>
							<label value="File:"/>
							<textbox width="99%"/>
						</row>
						<row>
							<label value="Type:"/>
							<hbox>
								<listbox rows="1" mold="select">
									<listitem label="Java Files,(*.java)"/>
									<listitem label="All Files,(*.*)"/>
								</listbox>
								<button label="Browse..."/>
							</hbox>
						</row>
						<row>
							<label value="Options:"/>
							<textbox rows="3" width="99%"/>
						</row>
					</rows>
				</grid>
				<button id="doModal" label="doModal" onClick="self.parent.doModal();"/>
			</window>
		</zk>`,
	);
	const checkStripe = () =>
		expect
			.poll(async () => {
				const rowId_01 = await page.locator("zk=.z-rows tr.z-row:eq(1)").getAttribute("id");
				const rowId_02 = await page.locator("zk=.z-grid-odd").first().getAttribute("id");
				return rowId_01 === rowId_02;
			})
			.toBe(true);

	await checkStripe();
	await page.locator("zk=$doModal").click();
	await waitResponse(); // the checks below must see the reply
	await checkStripe();
});
