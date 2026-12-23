import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2107675Test.scala.
test("B35-2107675", async ({ page }) => {
	await runZTL(
		`<zk>
			You shall see "Correct 4 Correct 3" below
			<separator bar="true"/>
			<zk switch="\${each}" forEach="zk, gwt">
				<zk case="gwt">
					Correct 3
				</zk>
				<zk case="\${each}" forEach="best, zk">
					Correct 4
				</zk>
				<zk>
					Error 3
				</zk>
			</zk>
		</zk>`,
	);
	await expect(page.locator("zk=@label:eq(1)")).toContainText("Correct 4");
	await expect(page.locator("zk=@label:eq(2)")).toContainText("Correct 3");
});
