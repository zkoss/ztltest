import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_composerTest.scala.
test("Z30-composer", async ({ page }) => {
	await runZTL(
		`<window id="winO" title="Original" apply="org.zkoss.zktest.test2.MyComposer">
			You shall see the title starting with "Composer: ", and with a border.
			<window id="win1" title="You shall not see this" apply="org.zkoss.zktest.test2.VoidComposer">
				Something wrong if you saw this
			</window>
			<zscript>
				voidComposer = new org.zkoss.zktest.test2.VoidComposer();
			</zscript>
			<window id="win2"  title="You shall not see this 2" apply="org.zkoss.zktest.test2.MyComposer, \${voidComposer}">
				Something wrong if you saw this
			</window>
		</window>`,
	);
	const winO = page.locator("zk=$winO");
	await expect(page.locator("zk=$win1")).toHaveCount(0);
	await expect(page.locator("zk=$win2")).toHaveCount(0);
	await expect(winO.locator("zkn=cap")).toHaveText("Composer: Original"); // its title bar
});
