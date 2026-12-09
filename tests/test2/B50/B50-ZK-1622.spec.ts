import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_1622Test.scala.
test("B50-ZK-1622", async ({ page }) => {
	await runZTL();
	for (const compName of ["listbox", "tree"]) {
		const main = page.locator(`zk=@${compName}`);
		await verScroll(main, 1);
		const cell = compName === "listbox" ? "listcell" : "treecell";
		await page.locator(`zk=.z-${cell}:contains(50)`).click();
		await main.locator("zk=.z-paging-next").click();
		await expect(page.locator(`zk=.z-${cell}:contains(51)`)).toBeVisible(); // the click's change has arrived
		await verScroll(main, 1);
		const cave = main.locator("zkn=cave"); // its content
		const body = main.locator("zkn=body"); // its scrolling area
		await expectEqualWithin(measure(cave, "outerHeight"), measure(body, "scrollHeight"), 2);
	}
});
