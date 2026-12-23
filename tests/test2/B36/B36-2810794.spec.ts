import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2810794Test.scala.
test("B36-2810794", async ({ page }) => {
	await runZTL(
		`<zk>
			You should not see any Javascript error in IE only
			<grid>
				<columns>
					<column label='column 1'/>
					<column label='column 2'/>
					<column label='column 3'/>
					<column label='column 4'/>
					<column label='column 5'/>
				</columns>
			</grid>
		</zk>`,
	);
	await expect(page.locator("zk=div.z-error")).toHaveCount(0);
});
