import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2933235Test.scala.
test("B50-2933235", async ({ page }) => {
	await runZTL(
		`<window title="Hello World!!" border="normal" width="400px">

			<combobox id="contentCbx" rows="1" cols="1" readonly="true" width="50px">
				<comboitem label="AAAAAAAAAAAAAAAAAAAAAAAAAAAAA" />
				<comboitem label="BBBBBBBBBBBBBBB" />
				<comboitem label="CBBB" />
			</combobox>

			<button label="Click me to change width that it should work.">
				<attribute name="onClick">
					contentCbx.setWidth("200px");
				</attribute>
			</button>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$contentCbx")).toHaveCSS("width", "200px");
});
