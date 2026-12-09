import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3086452Test.scala.
test("B50-3086452", async ({ page }) => {
	await runZTL(
		`<zk>
			Clicks the collapse button to open/close the following two boxes.
			Their behavior shall be the same: the total height won't be changed.

			<vbox height="200px" style="border:3px black solid">
				Column 1-1: The left-top box. To know whether a splitter is
				collapsed, you can listen to the onOpen event.
				<splitter id="s1" collapse="after" open="false"></splitter>
				Column 1-2: You can enforce to open or collapse programming by
				calling setOpen method.
			</vbox>
			<vbox height="200px" style="border:3px black solid">
				Column 1-1: The left-top box. To know whether a splitter is
				collapsed, you can listen to the onOpen event.
				<splitter id="s2" collapse="after" open="true"></splitter>
				Column 1-2: You can enforce to open or collapse programming by
				calling setOpen method.
			</vbox>
		</zk>`,
	);
	const upperBox = page.locator("zk=.z-vbox:eq(0)");
	const lowerBox = page.locator("zk=.z-vbox:eq(1)");
	const h = (await measure(upperBox, "height")) + (await measure(lowerBox, "height"));
	await page.locator("zk=$s1").locator("zkn=btn").click(); // its collapse button
	await page.locator("zk=$s2").locator("zkn=btn").click(); // its collapse button
	await expect(lowerBox.locator("zk=.z-label:contains(Column 1-2)")).toBeHidden(); // the lower splitter has closed
	const h1 = (await measure(upperBox, "height")) + (await measure(lowerBox, "height"));
	await expectEqualWithin(h1, h, 5);
});
