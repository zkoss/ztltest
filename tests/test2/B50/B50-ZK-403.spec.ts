import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_403Test.scala.
test("B50-ZK-403", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				String[] dictionary = { "abacus", "abase", "barcarole", "barefaced", "cadence", "cadenza", "death's-head", "debacle", "endear", "endemic", "endue", "facial", "facile", "facilitate", "gaiety", "gaily", "gainsay", "writhe", "writing", "wry", };

				ListModel dictModel= new SimpleListModel(dictionary);
			]]>
			</zscript>
			<div>
				Please test the following steps 4~5 times and each time test you have to reload this case.
				<separator/>
				1. type 'a' in the inputbox and the dropdownlist shall show 2 items. (please focus into the inputbox and type rapidly)

			</div>
			<combobox id="cb" autodrop="true" >
				<attribute name="onOpen"><![CDATA[
					self.setModel(dictModel);
				]]></attribute>
			</combobox>
			<combobox id="cb2" autodrop="true" >
				<attribute name="onOpen"><![CDATA[
					self.setModel(dictModel);
				]]></attribute>
			</combobox>
			<combobox id="cb3" autodrop="true" >
				<attribute name="onOpen"><![CDATA[
					self.setModel(dictModel);
				]]></attribute>
			</combobox>
			<combobox id="cb4" autodrop="true" >
				<attribute name="onOpen"><![CDATA[
					self.setModel(dictModel);
				]]></attribute>
			</combobox>
			<combobox id="cb5" autodrop="true" >
				<attribute name="onOpen"><![CDATA[
					self.setModel(dictModel);
				]]></attribute>
			</combobox>
		</zk>`,
	);
	for (const id of ["cb", "cb2", "cb3", "cb4", "cb5"]) {
		const cb = page.locator(`zk=$${id}`);
		const real = cb.locator("zkn=real"); // its input
		await real.click();
		await real.pressSequentially("a");
		await waitResponse(); // the blur below must come after its reply, which lets ZK send the typed text
		await blurField(real);
		await expect(cb.locator("zkn=cave").locator(":scope > *")).toHaveCount(2); // its popup's list of items
	}
});
