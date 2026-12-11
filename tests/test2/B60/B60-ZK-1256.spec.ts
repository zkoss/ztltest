import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1256Test.scala.
test("B60-ZK-1256", async ({ page }) => {
	await runZTL(
		`<zk>
			<window width="100%">
				1. clear the combobox value by pressing "backspace", then click outside combobox.<separator/>
				2. should see red "onSelect event triggered" message showed.<separator/>
				<combobox id="testCb" width="100px">
					<attribute name="onCreate"><![CDATA[
						List list2 = new ArrayList();
						list2.add("David");
						list2.add("Thomas");
						list2.add("Steven");
						ListModelList lm2 = new ListModelList(list2);
						lm2.addToSelection(lm2.get(0));
						testCb.setModel(lm2);
					]]></attribute>
					<attribute name="onSelect">
						lbl.setValue("onSelect event triggered");
					</attribute>
				</combobox>
				<label id="lbl" style="color: red"/>
			</window>
		</zk>`,
	);
	const real = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await caretToLineEnd(real);
	for (let i = 0; i < 6; i++) await real.press("Backspace");
	await page.locator("zk=.z-label:eq(0)").click(); // the first instruction line

	await expect(page.locator("zk=.z-label:contains(onSelect event triggered)").first()).toBeAttached();
});
