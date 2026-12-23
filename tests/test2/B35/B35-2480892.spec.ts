import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2480892Test.scala.
test("B35-2480892", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				String[] values = new String[] {"Red", "Blue", "Purple"};
			</zscript>

			You shall see three textbox components below. The value of them shall be
			Red, Blue and Purple, respectively.

			<ol xmlns="http://www.zkoss.org/2005/zk/native"
				xmlns:u="http://www.zkoss.org/2005/zul">
				<li forEach="\${values}"><u:textbox value="\${each}"/></li>
			</ol>
		</zk>`,
	);
	await expect(page.locator("zk=.z-textbox:eq(0)")).toHaveValue("Red");
	await expect(page.locator("zk=.z-textbox:eq(1)")).toHaveValue("Blue");
	await expect(page.locator("zk=.z-textbox:eq(2)")).toHaveValue("Purple");
});
