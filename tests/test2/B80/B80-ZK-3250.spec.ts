import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3250Test.scala.
test("B80-ZK-3250", async ({ page }) => {
	await runZTL();
	const body = page.locator("zk=.z-listbox-body");
	const button = page.locator("zk=@button");
	const log = getZKLog();

	await verScroll(body, 0);
	await waitResponse(); // the check below must see the scroll's effect
	await expect(log).toBe("");

	await button.click();
	await waitResponse(); // the check below must see the reply
	await expect(log).toBe("");

	await verScroll(body, 100);
	await expect(log).toBe("after setItemsInvalid_");
	await closeZKLog();

	await button.click();
	await expect(log).toBe("after setItemsInvalid_");
	await closeZKLog();

	await verScroll(body, 0);
	await expect(log).toBe("after setItemsInvalid_");
	await closeZKLog();

	await button.click();
	await waitResponse(); // the check below must see the reply
	await expect(log).toBe("");
});
