import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_F00633Test.scala.
test("Z60-F00633", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/F00633.zul"/>`);
	const l11 = page.locator("zk=$l11");
	const l12 = page.locator("zk=$l12");
	await expect(l11).toHaveText("onCreate 1");
	await expect(l12).toHaveText("onCreate 2");
	await page.locator("zk=$btn1").click();
	await expect(l11).toHaveText("doCommand1");
	await page.locator("zk=$btn2").click();
	await expect(l11).toHaveText("doCommand2");
	await page.locator("zk=$btn3").click();
	await expect(l11).toHaveText("doCommand3 btn3 true");
	await page.locator("zk=$btn4").click();
	await expect(l11).toHaveText("doCommand4 3 false null btn4 true");
	await page.locator("zk=$btn5").click();
	await expect(l11).toHaveText("doCommand5 99 true XYZ btn5 true");
	await page.locator("zk=$btn6").click();
	await expect(l11).toHaveText("doCommand6 9 true ABCD btn6 true");
	await page.locator("zk=$btn7").click();
	await expect(l11).toHaveText("doCommandX 9 true XYZ cmd7");
	await page.locator("zk=$btn8").click();
	await expect(l11).toHaveText("doCommandX 22 true ABCD cmd8");
	await page.locator("zk=$btn9").click();
	await expect(l11).toHaveText("doCommandX 9 false EFG cmd9");
	await page.locator("zk=$btn10").click();
	await expect(l12).toHaveText("object is btn10");
	await page.locator("zk=$btn11").click();
	await expect(l12).toHaveText("object is desktop");
	await page.locator("zk=$btn12").click();
	await expect(l12).toHaveText("object is h11");
});
