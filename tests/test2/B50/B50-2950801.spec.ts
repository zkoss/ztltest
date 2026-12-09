import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2950801Test.scala.
test("B50-2950801", async ({ page }) => {
	await runZTL(
		`<zk>
			Check it will not happen js error
			<borderlayout>
				<east>
					<hbox hflex="1" vflex="1" style="padding-top:20px"/>
				</east>
				<center>
					<label value="center" />
				</center>
			</borderlayout>
		</zk>`,
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
