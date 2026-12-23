import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1900Test.scala.
ignoreBrowsers("ios");
test("B65-ZK-1900", async ({ page }) => {
	// ios will popup the keyboard and make the test fail, but the behavior of this case to test is correct, so move to
	// zats
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				class ItemComparator implements Comparator {
					public int compare(Object text, Object label) {
						String val = text.toString().toLowerCase();

						if (val.isEmpty()) return 0;
						return label.toString().toLowerCase().startsWith(val)? 0: -1;
					}
				}

				List list = new ArrayList();
				list.add("01");
				list.add("02");
				list.add("03");
				ListModel model = ListModels.toListSubModel(
						new ListModelList(list), new ItemComparator(), 10);
			]]></zscript>
			When scroll combobox to the bottom and type "01", the dropdown should apears above it and have no blank.
			<div height="900px"></div>
			<combobox model="\${model}"
				autodrop="true" autocomplete="false">
			</combobox>
		</zk>`,
	);
	await windowResizeTo(1920, 900); // shorter than the page, so it scrolls to the combobox at the bottom
	await page.locator("body").hover();
	await page.mouse.wheel(0, 1000);
	const cb = page.locator("zk=.z-combobox");
	await cb.locator("zkn=real").pressSequentially("01"); // its input
	await waitResponse(); // the checks below must see the reply and the end of the popup's slide-down

	const $pp = cb.locator("zkn=pp"); // its popup
	await expect
		.poll(
			async () =>
				(await measure($pp, "offsetTop")) + (await measure($pp, "height")) <= (await measure(cb, "offsetTop")),
			{ message: "the dropdown should apears above it" },
		)
		.toBe(true);
	await expect($pp.locator("zk=.z-comboitem:contains(01)"), "the dropdown should have no blank").toBeVisible();
});
