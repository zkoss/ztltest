import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_3053Test.scala.
test("B70-ZK-3053", async ({ page }) => {
	await runZTL();
	let sent = 0; // the onClick events the page sends after the click: ten, 300 ms apart
	page.on("request", (r) => {
		if (/\/zkau/.test(r.url())) sent += r.postData()?.match(/cmd_\d+=onClick/g)?.length ?? 0;
	});
	// click the left button
	await page.locator("zk=button").nth(0).click();
	await expect.poll(() => sent, { timeout: 10_000 }).toBeGreaterThanOrEqual(10); // the page has sent all ten
	await waitResponse(); // the check below must see the last reply
	// check no message exist in zk.log
	await expect(getZKLog()).toBe("");
});
