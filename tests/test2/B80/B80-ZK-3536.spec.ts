import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3536Test.scala.
test("B80-ZK-3536", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").first().click(); // "enlarge width"
	await expect(measure(page.locator("zk=$bar"), "outerWidth")).toBe(1000); // the click's change has arrived
	const right = page.locator("zk=.z-menubar-right"); // the menubar's right scroll arrow
	const menus = page.locator("zk=.z-menubar-content > ul > .z-menu");
	const hiddenWidth = async (menu: typeof right) => {
		const box = (await menu.boundingBox())!;
		const body = (await page.locator("zk=.z-menubar-body").boundingBox())!;
		const arrow = (await right.boundingBox())!;
		const shownRight = Math.min(body.x + body.width, arrow.x);
		return box.x + box.width - shownRight;
	};
	const shownMenus = async () => {
		let n = 0;
		for (const menu of await menus.all()) if ((await hiddenWidth(menu)) < 1) n++;
		return n;
	};
	for (let i = 0; i < 5; i++) {
		const shown = await shownMenus();
		await right.click();
		// the arrow ignores a click while it scrolls
		await expect.poll(shownMenus).toBe(Math.min(shown + 1, await menus.count())); // the scroll has finished
	}
	await expect
		.poll(() => hiddenWidth(menus.last()), {
			message: "the last menu should show whole, not under the scroll arrow",
		})
		.toBeLessThan(1);
});
