import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1807414Test.scala.
test("B30-1807414", async ({ page }) => {
	await runZTL(
		`<window title="Test of setModel with declared content" border="normal">
			<label value="Version: \${desktop.webApp.version}"/>
			<zscript><![CDATA[
				import org.zkoss.util.Pair;

				List infos = new LinkedList();
				for (int j = 0; j < 5; ++j) {
					infos.add(new Pair("A" + j, "B" + j));
				}
				ListModelList model = new ListModelList(infos);
			]]></zscript>

			<grid id="x" >
				<rows>
					<row>
						<textbox value="ABC"/><textbox value="DEF"/><textbox value="YYY"/>
					</row>
				</rows>
			</grid>
			<zscript>
				x.setModel(model);
			</zscript>

			<separator/>

			<listbox id="y">
				<listitem>
					<listcell>
						<textbox value="A"/>
					</listcell>
					<listcell>
						<textbox value="B"/>
					</listcell>
				</listitem>
			</listbox>
			<zscript>
				y.setModel(model);
			</zscript>
		</window>`,
	);
	const x = page.locator("zk=$x");
	const y = page.locator("zk=$y");
	for (let i = 0; i < 5; i++) {
		const textR = page.locator("zk=@row").nth(i).locator("zk=@label");
		await expect(textR).toContainText("A" + i);
		await expect(textR).toContainText("B" + i);
	}
	await expect(nChildren(x.locator("zk=@rows"))).toBe(5);
	for (let i = 0; i < 5; i++) {
		const textL = page.locator("zk=@listitem").nth(i).locator("zk=div");
		await expect(textL).toContainText("A" + i);
		await expect(textL).toContainText("B" + i);
	}
	await expect(nChildren(y)).toBe(5);
});
