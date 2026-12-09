import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1575048Test.scala.
test("B30-1575048", async ({ page }) => {
	await runZTL();
	const userList = page.locator("zk=$userList");
	const del = page.locator("zk=.z-button:eq(0)"); // "Delete Selected"
	const itemId = page.locator("zk=$itemId");
	const itemName = page.locator("zk=$itemName");
	const add = page.locator("zk=.z-button:eq(1)"); // "Add"
	const firstItem = userList.locator("zk=@listitem").first();
	await firstItem.click();
	await waitResponse(); // Delete Selected needs the server to have the selection
	await del.click();
	await expect(attr(firstItem, "label")).toBe("2");
	const paging = userList.locator("zk=@paging");
	await expect(attr(paging, "totalSize")).toBe(5);
	await firstItem.click();
	await waitResponse(); // Delete Selected needs the server to have the selection
	await del.click();
	await expect(attr(firstItem, "label")).toBe("3");
	await expect(attr(paging, "totalSize")).toBe(4);
	await expect(paging).toBeHidden();
	// Test adding
	await itemId.pressSequentially("123");
	await blurField(itemId);
	await itemName.pressSequentially("123");
	await blurField(itemName);
	await add.click();
	await paging.locator("zk=.z-paging-next").click();
	await expect(attr(lastChild(userList), "label")).toBe("123");
	await expect(attr(paging, "totalSize")).toBe(5);
	await expect(paging).toBeVisible();
});
