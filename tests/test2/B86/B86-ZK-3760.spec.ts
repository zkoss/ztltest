import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_3760Test.scala.
test("B86-ZK-3760", async ({ page }) => {
	await runZTL();
	const contact = page.locator("zk=$contact");
	const settings = page.locator("zk=$settings");
	const level1 = page.locator("zk=$level1");
	const level2 = page.locator("zk=$level2");
	const center = page.locator("zk=@center");
	const cave = center.locator("zkn=cave"); // its scrolling area
	await cave.hover();
	await page.mouse.wheel(0, 500);
	await expect(measure(cave, "scrollTop")).toBe(500); // the scroll has finished
	await contact.click();
	const contactBottom = (await measure(contact, "height")) + (await measure(contact, "offsetTop"));
	await expectEqualWithin(contactBottom, measure(level1, "offsetTop"), 10);
	await settings.click();
	if ((await themeName()) === "iceblue") {
		const level1Bottom = (await measure(level1, "height")) + (await measure(level1, "offsetTop"));
		await expectEqualWithin(level1Bottom, measure(level2, "offsetTop"), 10);
	} else {
		await expect(level2, "the nested item should be visible after opening Settings").toBeVisible();
		await expect
			.poll(async () => (await measure(level2, "offsetTop")) > (await measure(settings, "offsetTop")), {
				message: "the nested item should be below Settings",
			})
			.toBe(true);
	}
});
