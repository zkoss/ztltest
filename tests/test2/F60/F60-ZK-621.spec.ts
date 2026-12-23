import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_621Test.scala.
test("F60-ZK-621", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="15px" />
			<div height="25px">Open combobox (the left one).</div>
			<div height="25px">You should see the message become 'message: combobox is open? true'.</div>
			<div height="25px">Close combobox (the left one).</div>
			<div height="25px">You should see the message become 'message: combobox is open? false'.</div>
			<div height="25px">Test above steps for the bandbox (the right one).</div>
			<combobox id="cbx">
				<attribute name="onOpen">
					lb.setValue("message: combobox is open? " + self.isOpen());
				</attribute>
				<comboitem label="Simple and Rich"/>
				<comboitem label="Cool!"/>
				<comboitem label="Ajax and RIA"/>
			</combobox>
			<bandbox id="bd">
				<attribute name="onOpen">
					lb.setValue("message: bandbox is open? " + self.isOpen());
				</attribute>
				<bandpopup>
					<listbox width="200px">
						<listhead>
							<listheader label="Name" />
							<listheader label="Description" />
						</listhead>
						<listitem>
							<listcell label="John" />
							<listcell label="CEO" />
						</listitem>
					</listbox>
				</bandpopup>
			</bandbox>
			<label id="lb" value="message: " />
		</zk>`,
	);
	const cbxBtn = page.locator("zk=$cbx").locator("zkn=btn"); // the Combobox's drop-down button
	const bdBtn = page.locator("zk=$bd").locator("zkn=btn"); // the Bandbox's drop-down button
	const lb = page.locator("zk=$lb");
	await cbxBtn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the button ignores a click until then
	await expect(
		prop(lb, "innerHTML"),
		"You should see the message become 'message: combobox is open? true'.",
	).toContain("message: combobox is open? true");
	await cbxBtn.click();
	await expect(
		prop(lb, "innerHTML"),
		"You should see the message become 'message: combobox is open? false'.",
	).toContain("message: combobox is open? false");
	await bdBtn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and the button ignores a click until then
	await expect(
		prop(lb, "innerHTML"),
		"You should see the message become 'message: bandbox is open? true'.",
	).toContain("message: bandbox is open? true");
	await bdBtn.click();
	await expect(
		prop(lb, "innerHTML"),
		"You should see the message become 'message: bandbox is open? false'.",
	).toContain("message: bandbox is open? false");
});
