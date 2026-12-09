import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2389Test.scala.
test("B70-ZK-2389", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<zk>
			<div>
				if you see the javascript error after clicking add button, it's a bug.
			</div>
			<hlayout id="layout">
				<button label="add" onClick="layout.appendChild(new Popup());" />
			</hlayout>
		</zk>`,
	);
	await page.locator("zk=@button").click({ position: { x: 1, y: 1 } });
	await expect(page.locator("zk=$layout").locator(":scope > *")).toHaveCount(2); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
