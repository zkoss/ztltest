import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3303725Test.scala.
test("B50-3303725", async ({ page }) => {
	await runZTL();
	const ptl = page.locator("zk=$ptl");
	const p1 = page.locator("zk=$p1");
	const p2 = page.locator("zk=$p2");
	const p3 = page.locator("zk=$p3");
	const cap = p2.locator("zkn=cap"); // its title bar
	await cap.dragTo(p1.locator("zk=.z-panelchildren"), {
		sourcePosition: { x: 100, y: 10 },
		targetPosition: { x: 100, y: 180 },
	});
	await expect(p2).toBeVisible(); // the drop's change has arrived
	const column = page.locator("zk=.z-portalchildren").first().locator("zkn=cave"); // the left column's content
	const columnHeight = await measure(column, "height");
	await expect
		.poll(
			async () => {
				const boxes = [(await p1.boundingBox())!, (await p2.boundingBox())!, (await p3.boundingBox())!];
				const span = Math.max(...boxes.map((b) => b.y + b.height)) - Math.min(...boxes.map((b) => b.y));
				return Math.abs(span - columnHeight);
			},
			{ message: "the three panels should fill the column from top to bottom" },
		)
		.toBeLessThanOrEqual(1);
	await expect(ptl.locator("zk=.z-panel").nth(1)).toHaveId((await p2.getAttribute("id"))!);
});
