import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2929590Test.scala.
test("B50-2929590", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	const modalWin = page.locator("zk=$win");
	const offsetLeft = await measure(modalWin, "offsetLeft");
	const offsetTop = await measure(modalWin, "offsetTop");
	await dragAndDrop(modalWin.locator("zk=.z-window-header-move"), { x: 50, y: 50 }); // its title bar
	await expect(measure(modalWin, "offsetLeft")).not.toBe(offsetLeft);
	await expect(measure(modalWin, "offsetTop")).not.toBe(offsetTop);
});
