import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F51/F51_ZK_216_treeTest.scala.
test("F51-ZK-216-tree", async ({ page }) => {
	await runZTL();
	const trOne = page.locator("zk=$trOne");
	const trTwo = page.locator("zk=$trTwo");
	const clickAndVerify = async (node: string, child: string, actor: Locator, checker: Locator, toOpen: boolean) => {
		const nodeOne = actor.locator("zkn=body").locator(`zk=.z-treerow:contains(${node})`);
		const nodeTwo = checker.locator("zkn=body").locator(`zk=.z-treerow:contains(${node})`);
		const childOne = actor.locator("zkn=body").locator(`zk=.z-treerow:contains(${child})`);
		const childTwo = checker.locator("zkn=body").locator(`zk=.z-treerow:contains(${child})`);
		const status = toOpen ? "opened" : "closed";
		await nodeOne.locator("zkn=open").click();
		await expect(childTwo).toBeVisible({ visible: toOpen }); // the other tree's change has arrived
		// check only
		await expect(nodeOne.locator("zkn=open"), "Act icon should exists").toBeAttached();
		await expect(nodeTwo.locator("zkn=open"), "Act icon should exists").toBeAttached();
		await expect
			.poll(
				async () =>
					(await childOne.count()) > 0 &&
					(await childTwo.count()) > 0 &&
					(await childOne.isVisible()) === (await childTwo.isVisible()),
				{ message: `Should ${status}` },
			)
			.toBe(toOpen);
	};
	await clickAndVerify("/dist", "/src", trOne, trTwo, true);
	await clickAndVerify("/lib", "zk.jar", trTwo, trOne, true);
	await clickAndVerify("/lib", "zk.jar", trOne, trTwo, false);
	await clickAndVerify("/dist", "/src", trTwo, trOne, false);
});
