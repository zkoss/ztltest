import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3031562Test.scala.
test("B50-3031562", async ({ page }) => {
	await runZTL(
		`<zk>
			<label
				value="The AA and BB should be in the same line, if iin different line, it's wrong" />
			<hbox id="hbox">
				<div>AA</div>
				<div>BB</div>
			</hbox>

			<label id="msg" style="color:red;">
				<attribute name="onCreate">
					if ("default".equals(hbox.getOrient()))
						self.setValue("The hbox's mold should be horizontal, not "
								+ hbox.getOrient());
				</attribute>
			</label>
		</zk>`,
	);
	await expect(page.locator("zk=$msg")).toHaveText("");
});
