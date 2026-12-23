import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3086343Test.scala.
test("B50-3086343", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="native">
			<zscript>
				void change(Div d) {
					parent.insertBefore(d, parent.firstChild);
				}
			</zscript>
			Please click the blue area, it shall become the first child.
			Then click the red area, it shall become the first child.
			<div id="parent">
				<div id="first" onClick="change(self)" style="background:red">
					<n:h1>Item A.1</n:h1>
					<n:h1>Item A.2</n:h1>
					<n:h1>Item A.3</n:h1>
				</div>
				<div id="second" onClick="change(self)" style="background:blue">
					<n:h1>Item B.1</n:h1>
					<n:h1>Item B.2</n:h1>
					<n:h1>Item B.3</n:h1>
				</div>
			</div>
		</zk>`,
	);
	// the i-th heading of the lower area
	const heading = (i: number) => page.locator(`zk=div > div > div:eq(1) > h1:eq(${i})`);
	for (let i = 0; i < 3; i++) {
		const y = i + 1;
		await expect(heading(i)).toHaveText("Item B." + y);
	}
	await page.locator("zk=$second").click({ position: { x: 10, y: 10 } });
	for (let i = 0; i < 3; i++) {
		const y = i + 1;
		await expect(heading(i)).toHaveText("Item A." + y);
	}
});
