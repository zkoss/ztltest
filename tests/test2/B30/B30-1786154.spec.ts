import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1786154Test.scala.
test("B30-1786154", async ({ page }) => {
	await runZTL(
		`<zk>
			expect to get 100 ~ 104 in first row, then 105 ~ 109 for next row.
			<zscript>
				int[] counts = new int[2];
				String[] labels = new String[] {"100", "101", "102", "103", "104", "105",
						"106", "107", "108", "109", "110"};
			</zscript>
			<grid>
				<rows>

					<row forEach="\${counts}">
						<button forEach="\${labels}"
							forEachBegin="\${forEachStatus.previous.index * 5}"
							forEachEnd="\${forEachStatus.previous.index * 5 + 4}"
							label='\${each} , \${forEachStatus.previous.index}'/>
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	await expect(page.locator("zk=@button:eq(0)")).toHaveText("100 , 0");
	await expect(page.locator("zk=@button:eq(1)")).toHaveText("101 , 0");
	await expect(page.locator("zk=@button:eq(2)")).toHaveText("102 , 0");
	await expect(page.locator("zk=@button:eq(3)")).toHaveText("103 , 0");
	await expect(page.locator("zk=@button:eq(4)")).toHaveText("104 , 0");
	await expect(page.locator("zk=@button:eq(5)")).toHaveText("105 , 1");
	await expect(page.locator("zk=@button:eq(6)")).toHaveText("106 , 1");
	await expect(page.locator("zk=@button:eq(7)")).toHaveText("107 , 1");
	await expect(page.locator("zk=@button:eq(8)")).toHaveText("108 , 1");
	await expect(page.locator("zk=@button:eq(9)")).toHaveText("109 , 1");
});
