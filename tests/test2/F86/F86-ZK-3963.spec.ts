import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F86/F86_ZK_3963Test.scala.
test("F86-ZK-3963", async ({ page }) => {
	await runZTL();
	const zkLog = getZKLog();
	const findButtonByContent = (content: string) => page.locator(`zk=.z-button:contains(${content})`);
	const findNodeByContent = (content: string) =>
		page.locator(`zk=.z-organigram:eq(0) .z-orgnode:contains(${content})`);
	const getSelectedItem = findButtonByContent("getSelectedItem()");
	const getItemCount = findButtonByContent("getItemCount()");
	const getVisibleItemCount = findButtonByContent("getVisibleItemCount()");
	const clickAndVerifyLog = async (target: Locator, log: string) => {
		await target.click();
		await expect(zkLog).toBe(log);
		await closeZKLog();
	};

	await findButtonByContent("setSelectedItem(item3)").click();
	await clickAndVerifyLog(getSelectedItem, "item3");
	await findButtonByContent("setSelectedItem(null)").click();
	await clickAndVerifyLog(getSelectedItem, "null");
	await findNodeByContent("item1").first().click(); // item1, not item10 or item11
	await expect(zkLog).toBe("onSelect: item1");
	await closeZKLog();
	await clickAndVerifyLog(getSelectedItem, "item1");
	await clickAndVerifyLog(getItemCount, "9");
	await clickAndVerifyLog(getVisibleItemCount, "9");
	await findNodeByContent("item3").locator("zk=.z-orgnode-icon").click();
	await clickAndVerifyLog(getItemCount, "9");
	await clickAndVerifyLog(getVisibleItemCount, "4");
	await findButtonByContent("clear()").click();
	await expect(page.locator("zk=.z-organigram:eq(0) .z-orgnode")).toHaveCount(0); // the clear's change has arrived
	await clickAndVerifyLog(getItemCount, "0");
});
