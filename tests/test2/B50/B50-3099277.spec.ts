import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3099277Test.scala.
test("B50-3099277", async ({ page }) => {
	await runZTL(
		`<zk>
			You shall see "value 1" on the right bottom corner after click the button.
			<separator/>
			<listbox name="listbox" mold="select">
				<listitem label="item1" value="value 1"/>
			</listbox>
			<button id="btn" label="click" xmlns:w="client">
				<attribute w:name="onClick"><![CDATA[
					zk.log(this.previousSibling.firstChild.$n().value);

				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(getZKLog()).toContain("value 1");
});
