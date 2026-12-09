import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F86/F86_ZK_3963_2Test.scala.
test("F86-ZK-3963-2", async ({ page }) => {
	await runZTL(`<include src="/test2/F86-ZK-3963.zul"/>`);
	const zkLog = getZKLog();
	// copy from F86_ZK_3963Test - Start
	const findButtonByContent = (content: string) => page.locator(`zk=.z-button:contains(${content})`);
	const findNodeByContent = (content: string) =>
		page.locator(`zk=.z-organigram:eq(0) .z-orgnode:contains(${content})`);
	const getSelectedItem = findButtonByContent("getSelectedItem()");
	const getItemCount = findButtonByContent("getItemCount()");
	const isOpen = findButtonByContent("isOpen");
	const isSelected = findButtonByContent("isSelected");
	const clickAndVerifyLog = async (target: Locator, log: string) => {
		await target.click();
		await expect(zkLog).toBe(log);
		await closeZKLog();
	};
	// copy from F86_ZK_3963Test - End

	await findButtonByContent("remove3").click();
	await expect(findNodeByContent("item3")).toHaveCount(0);
	await clickAndVerifyLog(getItemCount, "3");
	await findButtonByContent("add3").click();
	await expect(findNodeByContent("item3")).toHaveCount(1);
	await clickAndVerifyLog(getItemCount, "4");
	await findButtonByContent("select3").click();
	await clickAndVerifyLog(isSelected, "true");
	await clickAndVerifyLog(getSelectedItem, "item3");
	await findButtonByContent("clearSelection").click();
	await clickAndVerifyLog(isSelected, "false");
	await clickAndVerifyLog(getSelectedItem, "null");
	await findButtonByContent("open3").click();
	await expect(findNodeByContent("item5")).toBeVisible(); // item3's opening has arrived
	await clickAndVerifyLog(isOpen, "true");
	await clickAndVerifyLog(getItemCount, "7");
});
