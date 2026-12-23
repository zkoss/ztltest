import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3016_1Test.scala.
test("B80-ZK-3016-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B80-ZK-3016.zul"/>`);
	const $btn = page.locator("zk=$btn2");
	await expect($btn).toHaveCount(1);
	await $btn.click();
	const $tab1 = page.locator("zk=$tab1");
	const $tab2 = page.locator("zk=$tab2");
	const $tab3 = page.locator("zk=$tab3");
	const $tab4 = page.locator("zk=$tab4");
	await expect($tab2).toContainText("Contact Requests (XXXXXXXXXXXXXXXX)"); // the click's change has arrived
	await expect.poll(async () => (await measure($tab1, "offsetTop")) - (await measure($tab2, "offsetTop"))).toBe(0);
	await expect.poll(async () => (await measure($tab2, "offsetTop")) - (await measure($tab3, "offsetTop"))).toBe(0);
	await expect.poll(async () => (await measure($tab3, "offsetTop")) - (await measure($tab4, "offsetTop"))).toBe(0);
});
