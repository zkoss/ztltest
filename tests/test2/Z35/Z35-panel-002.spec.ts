import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z35/Z35_panel_002Test.scala.
test("Z35-panel-002", async ({ page }) => {
	await runZTL();
	const panel = page.locator("zk=@panel");
	const exp = panel.locator("zkn=exp"); // its collapse button
	const min = panel.locator("zkn=min"); // its minimize button
	const max = panel.locator("zkn=max"); // its maximize button
	const close = panel.locator("zkn=close"); // its close button
	const clickThenValidate = async (selector: string, validator: () => Promise<void>) => {
		await page.locator(`zk=${selector}`).click({ position: { x: 2, y: 2 } });
		await waitResponse(); // the checks must see the reply, which redraws the panel
		await validator();
	};

	await clickThenValidate("$btn1", async () => {
		await expect(exp).toBeVisible();
	});
	await clickThenValidate("$btn2", async () => {
		await expect(exp).toBeVisible();
		await expect(min).toBeVisible();
	});
	await clickThenValidate("$btn3", async () => {
		await expect(exp).toBeVisible();
		await expect(min).toBeVisible();
		await expect(max).toBeVisible();
	});
	await clickThenValidate("$btn4", async () => {
		await expect(exp).toBeVisible();
		await expect(min).toBeVisible();
		await expect(max).toBeVisible();
		await expect(close).toBeVisible();
	});

	await clickThenValidate("$btn3", async () => {
		await expect(exp).toBeVisible();
		await expect(min).toBeVisible();
		await expect(close).toBeVisible();
	});
	await clickThenValidate("$btn3", async () => {
		await expect(exp).toBeVisible();
		await expect(min).toBeVisible();
		await expect(max).toBeVisible();
		await expect(close).toBeVisible();
	});

	await clickThenValidate("$btnFloat", async () => {
		await expect(page.locator("zk=.z-panel")).toHaveCSS("position", "absolute");
	});

	await expect(page.locator("zk=.z-panel-header-move")).toHaveCount(0);

	await clickThenValidate("$btnMove", async () => {
		await expect(page.locator("zk=.z-panel-header-move")).toHaveCount(1);
	});

	await clickThenValidate("$btnFloat", async () => {
		await expect(page.locator("zk=.z-panel")).not.toHaveCSS("position", "absolute");
		// We can't move it when it's not in floatable mode.
		await expect(page.locator("zk=.z-panel-header-move")).toHaveCount(0);
	});

	await exp.click();
	await expect(page.locator("zk=.z-panel-body")).toBeHidden();

	await exp.click();
	await expect(page.locator("zk=.z-panel-body")).toBeVisible();
});
