import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1732Test.scala.
test("B65-ZK-1732", async ({ page }) => {
	await runZTL(
		`<zk>
			Click <button label="show/hide">
				<attribute name="onClick"><![CDATA[
					lb.setVisible(!lb.isVisible());
					lb.invalidate();
				]]></attribute>
			</button> button, should see a listbox show/hide accordingly.
			<hlayout>
				<listbox id="lb" visible="false">
					<listhead>
						<listheader label="column" />
					</listhead>
					<listitem forEach="1,2,3" label="item \${each}" />
				</listbox>
			</hlayout>
		</zk>`,
	);
	const btn = page.locator("zk=.z-button:eq(0)");
	await btn.click();
	await expect(page.locator("zk=.z-listbox")).toBeVisible(); // the click's change has arrived

	await expect(page.locator("zk=.z-listbox"), "should see a listbox show").toHaveCount(1);

	await btn.click();

	await expect(page.locator("zk=.z-listbox"), "should see a listbox hide").toBeHidden();
});
