import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3183691Test.scala.
test("B50-3183691", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click the click button and you shall see a listbox being open and dropped</li>
				</ul>
			]]></html>

			<button id="btn" label="click" xmlns:w="client" w:onClick="var lb = zk.Widget.$(jq('@listbox'));lb.fire('onSelect');lb.fire('onSelect');"/>
			<listbox width="200px">
				<attribute name="onSelect"><![CDATA[
					div.getChildren().clear();
					Executions.createComponentsDirectly(
						"<combobox id=\\"cb\\" open=\\"true\\"><comboitem label=\\"item\\" forEach=\\"1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1\\"/></combobox>",
						"zul",div,null);
				]]></attribute>
				<listitem label="item"/>
				<listitem label="item"/>
			</listbox>
			<div id="div" />
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	const cb = page.locator("zk=$cb");
	await expect(cb).toBeAttached();
	await expect(prop(cb.locator("zkn=pp"), "style.display")).not.toBe("none"); // its popup
});
