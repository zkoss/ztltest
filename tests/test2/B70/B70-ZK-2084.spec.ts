import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2084Test.scala.
test("B70-ZK-2084", async ({ page }) => {
	await runZTL();
	const checkResult = async (index: number, result: string) => {
		const ds = page.locator("zk=.z-doublespinner").nth(index);
		await ds.locator("zkn=btn-up").click({ position: { x: 5, y: 5 } }); // its up button
		await ds.locator("zkn=btn-down").click({ position: { x: 5, y: 5 } }); // its down button
		await expect(ds.locator("zkn=real"), `should see ${result}`).toHaveValue(result); // its input
	};
	await checkResult(0, "0.0");
	await checkResult(1, "0.0");
	await checkResult(2, "0.00");
});
