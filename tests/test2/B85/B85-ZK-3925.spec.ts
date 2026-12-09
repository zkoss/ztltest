import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3925Test.scala.
test("B85-ZK-3925", async ({ page }) => {
	await runZTL();
	const panel = page.locator("zk=@panel");
	const max = panel.locator("zkn=max"); // its maximize button
	await max.click();
	await page.locator("zk=@button").click();
	// After clicking the button, click the maximized tag as soon as possible
	await max.click();
	await waitResponse(); // the restore below must come after both clicks' replies
	await max.click();
	await expect(prop(panel, "offsetWidth"), "the panel should get back its width of 400px").toBe(400);
	await expect(prop(panel, "offsetHeight"), "the panel should get back its height of 300px").toBe(300);
});
