import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F86/F86_ZK_3963_1Test.scala.
test("F86-ZK-3963-1", async ({ page }) => {
	await runZTL(`<include src="/test2/F86-ZK-3963.zul"/>`);
	const zkLog = getZKLog();
	// copy from F86_ZK_3963Test - Start
	const findButtonByContent = (content: string) => page.locator(`zk=.z-button:contains(${content})`);
	const findNodeByContent = (content: string) =>
		page.locator(`zk=.z-organigram:eq(0) .z-orgnode:contains(${content})`);
	const getSelectedItem = findButtonByContent("getSelectedItem()");
	const getVisibleItemCount = findButtonByContent("getVisibleItemCount()");
	const isOpen = findButtonByContent("isOpen");
	const isSelected = findButtonByContent("isSelected");
	const clickAndVerifyLog = async (target: Locator, log: string) => {
		await target.click();
		await expect(zkLog).toBe(log);
		await closeZKLog();
	};
	// copy from F86_ZK_3963Test - End
	const testItem3Selectable = async (button: Locator) => {
		await button.click();
		await waitResponse(); // its reply makes item3 unselectable, which the item3 click below relies on
		await findNodeByContent("item3").click();
		await clickAndVerifyLog(isSelected, "false");
		await button.click();
	};

	await testItem3Selectable(findButtonByContent("setDisabled"));
	await testItem3Selectable(findButtonByContent("setSelectable"));
	await findButtonByContent("appendChild").click();
	await expect(findNodeByContent("newItem")).toHaveCount(1);
	await findButtonByContent("removeChild").click();
	await expect(findNodeByContent("newItem")).toHaveCount(0);
	await clickAndVerifyLog(isOpen, "true");
	await findButtonByContent("setOpen").click();
	await expect(findNodeByContent("item5")).toBeHidden(); // item3's close has arrived
	await clickAndVerifyLog(isOpen, "false");
	await clickAndVerifyLog(getVisibleItemCount, "4");
	await clickAndVerifyLog(isSelected, "false");
	// "setSelectedItem(item3)", the first button whose label contains it
	await findButtonByContent("setSelected").first().click();
	await clickAndVerifyLog(isSelected, "true");
	await clickAndVerifyLog(getSelectedItem, "item3");
	await clickAndVerifyLog(findButtonByContent("getLevel"), "1");
	await clickAndVerifyLog(findButtonByContent("getParentItem"), "item1");
	await clickAndVerifyLog(findButtonByContent("isContainer"), "true");
	await clickAndVerifyLog(findButtonByContent("isEmpty"), "false");
});
