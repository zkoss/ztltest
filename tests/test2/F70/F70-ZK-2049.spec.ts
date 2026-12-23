import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_2049Test.scala.
test("F70-ZK-2049", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=.z-button").nth(0); // "left click"
	const btn1 = page.locator("zk=.z-button").nth(1); // "right click"
	const menupopup = page.locator("zk=.z-menupopup");
	const shownMenupopup = page.locator("zk=.z-menupopup:visible");
	await btn.click({ position: { x: 5, y: 5 } });
	await expect(menupopup.first(), "open the menupopup").toBeAttached();

	// pressed at 2,2: the menupopup opens at the 5,5 press, so this press stays up and left of it; at 1,1 Firefox
	// misses Marble's borderless, rounded button and presses the layout
	await btn.click({ position: { x: 2, y: 2 } });
	await expect(shownMenupopup, "it will close").toHaveCount(0);

	await btn1.click({ button: "right", position: { x: 5, y: 5 } });
	await expect(page.locator("zk=$ct")).toBeVisible(); // the context menu has opened
	await expect(menupopup.first(), "open the menupopup").toBeAttached();
	await btn1.click({ button: "right", position: { x: 2, y: 2 } }); // 2,2 as above
	await expect(shownMenupopup, "it will close").toHaveCount(0);
});
