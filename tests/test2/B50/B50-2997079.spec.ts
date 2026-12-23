import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2997079Test.scala.
test("B50-2997079", async ({ page }) => {
	await runZTL(
		`<window id="main" xmlns:w="http://www.zkoss.org/2005/zk/client">
			<label id="i" value="Click test1 and then test2. Then, you shall see the background becomes blue"/>
			<button label="test1">
				<attribute name="onClick"><![CDATA[
					Script s = new Script();
					s.setContent("function chkgnd(n) {n.setStyle('background:blue');}");
					s.setParent(main);
				]]></attribute>
			</button>
			<button label="test2" w:onClick="chkgnd(this.$f().i)"/>
		</window>`,
	);
	await page.locator('zk=@button[label="test1"]').click();
	await waitResponse(); // the next click calls chkgnd, which the reply defines
	await page.locator('zk=@button[label="test2"]').click();
	await expect(page.locator("zk=.z-label"), "css: []").toHaveCSS("background-color", "rgb(0, 0, 255)"); // blue
});
