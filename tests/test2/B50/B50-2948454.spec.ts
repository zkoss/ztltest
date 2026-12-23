import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2948454Test.scala.
test("B50-2948454", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "move button"</li>
					<li>Then, click "test" and you shall see the "success: target" message</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				move() {
					Div div = new Div();
					div.appendChild(win);
					cave.appendChild(div);
				}
			]]></zscript>
			<button label="move button" onClick="move()"/>
			<window id="cave" border="normal">
				<label id="inf" value="target"/>
			</window>

			<window id="win">
				<zscript>
					//nothing but force it to be evaluated
				</zscript>
				<button label="click" onClick='alert("success:" + inf.value)' />
			</window>
		</zk>`,
	);
	await page.locator('zk=@button[label="move button"]').click();
	await expect(page.locator("zk=$cave").locator("zk=$win")).toBeVisible(); // the click's change has arrived
	await page.locator('zk=@button[label="click"]').click();
	await expect(prop(page.locator("zk=.z-messagebox .z-label"), "innerHTML")).toBe("success:target");
});
