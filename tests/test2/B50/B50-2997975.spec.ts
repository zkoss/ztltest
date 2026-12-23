import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2997975Test.scala.
test("B50-2997975", async ({ page }) => {
	await runZTL();
	const d = page.locator("zk=$d");
	const c = page.locator("zk=$c");
	const b = page.locator("zk=$b");
	const t = page.locator("zk=$t");
	const s = page.locator("zk=$s");
	const btn = page.locator("zk=$btn");
	const checkButtonDisplay = (jqbtn: Locator, shallDisplay: boolean) =>
		shallDisplay ? expect(jqbtn).not.toHaveCSS("display", "none") : expect(jqbtn).toHaveCSS("display", "none");

	await b.locator("zkn=real").click(); // its input
	await expect(b.locator("zkn=pp")).toBeHidden(); // its popup
	await checkButtonDisplay(b.locator("zkn=btn"), false); // its drop-down button
	await c.locator("zkn=real").click(); // its input
	await expect(c.locator("zkn=pp")).toBeHidden(); // its popup
	await checkButtonDisplay(c.locator("zkn=btn"), false); // its drop-down button
	await d.locator("zkn=real").click(); // its input
	await expect(d.locator("zkn=pp")).toBeHidden(); // its popup
	await checkButtonDisplay(d.locator("zkn=btn"), false); // its drop-down button
	await checkButtonDisplay(t.locator("zkn=btn"), false); // its spin buttons
	await checkButtonDisplay(s.locator("zkn=btn"), false); // its spin buttons
	await btn.click();
	await b.locator("zkn=real").click();
	await expect(b.locator("zkn=btn")).toBeVisible(); // the clicks' change has arrived
	await expect(b.locator("zkn=pp")).toBeHidden();
	await checkButtonDisplay(b.locator("zkn=btn"), true);
	await c.locator("zkn=real").click();
	await expect(c.locator("zkn=pp")).toBeVisible();
	await checkButtonDisplay(c.locator("zkn=btn"), true);
	await d.locator("zkn=real").click();
	await expect(d.locator("zkn=pp")).toBeVisible();
	await checkButtonDisplay(d.locator("zkn=btn"), true);
	await checkButtonDisplay(t.locator("zkn=btn"), true);
	await checkButtonDisplay(s.locator("zkn=btn"), true);
});
