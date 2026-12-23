import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_568Test.scala.
test("B50-ZK-568", async ({ page }) => {
	await runZTL();
	const box = page.locator("zk=$box");
	const boxBtn = box.locator("zkn=btn"); // its drop-down button
	const real = box.locator("zkn=real"); // its input
	const btn = page.locator("zk=$btn");
	const pp = box.locator("zkn=pp"); // its popup
	const item15 = pp.locator("zk=.z-comboitem").nth(14);
	const lastItem = pp.locator("zk=.z-comboitem").nth(49);

	await boxBtn.click({ position: { x: 5, y: 5 } });
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await verScroll(pp, await prop(lastItem, "offsetTop"));
	await lastItem.click({ position: { x: 5, y: 5 } });
	await expect(pp).toBeHidden(); // the popup has closed
	await boxBtn.click({ position: { x: 5, y: 5 } });
	await expect
		.poll(
			async () => {
				const top = Math.trunc(await prop(pp, "scrollTop"));
				const offset = await prop(lastItem, "offsetTop");
				const bottom = Math.trunc(await prop(pp, "scrollTop")) + (await measure(pp, "height"));
				return offset >= top && offset <= bottom;
			},
			{ message: "the last item should in view of drop down list" },
		)
		.toBe(true);
	await btn.click({ position: { x: 5, y: 5 } });
	await expect(pp).toBeHidden(); // the popup has closed
	await expect(real).toHaveValue("name15"); // the click's change has arrived
	await boxBtn.click({ position: { x: 5, y: 5 } });
	await expect
		.poll(
			async () => {
				const top = Math.trunc(await prop(pp, "scrollTop"));
				const offset = (await prop(item15, "offsetTop")) + 4;
				const bottom = Math.trunc(await prop(pp, "scrollTop")) + (await measure(pp, "height"));
				return offset >= top && offset <= bottom;
			},
			{ message: "item 15 should in view of drop down list" },
		)
		.toBe(true);
});
