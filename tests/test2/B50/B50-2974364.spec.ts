import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2974364Test.scala.
test("B50-2974364", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click siwtchStyle then the text shall become green and bold</li>
					<li>Click again and the text shall become black and normal</li>
				</ul>
			]]></html>
			<bandbox id="bb" value="something">
				<bandpopup>
					<listbox width="100px">
						<listitem label="A" />
						<listitem label="B" />
						<listitem label="C" />
					</listbox>
				</bandpopup>
			</bandbox>
			<button id="btn" label="switchStyle" onClick="switchStyle()" />
			<zscript>
				void switchStyle() {
					Object tag = btn.getAttribute("tag");
					if (tag == null) {
						btn.setAttribute("tag", "1");
						bb.setStyle("color:green;font-weight:bold");
					} else {
						btn.removeAttribute("tag");
						bb.setStyle("");
					}
				}
			</zscript>
		</zk>`,
	);
	const btn = page.locator("zk=$btn");
	const bandinp = page.locator("zk=$bb").locator("zkn=real"); // its input
	const origColor = await css(bandinp, "color");
	await btn.click();
	await expect(bandinp).toHaveCSS("color", "rgb(0, 128, 0)"); // green
	await expect(bandinp).toHaveCSS("font-weight", "700");
	await btn.click();
	await expect(bandinp).toHaveCSS("color", origColor);
	await expect(bandinp).toHaveCSS("font-weight", "400");
});
