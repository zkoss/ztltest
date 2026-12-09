import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2721977Test.scala.
test("B36-2721977", async ({ page }) => {
	await runZTL(
		`<zk>
			1.Press the button "save" twice or thrice, you should always see the two error box.
			<window title="My First Window" border="normal" width="200px">
				<vlayout>
					<textbox id="txb1"/>
					<textbox id="txb2"/>
				</vlayout>
				<button id="btn" label="save" onClick="save()"/>
				<zscript>
					public void save() {
						ArrayList al = new ArrayList();
						try{
							if(txb1.getValue() == null || txb1.getValue().length() == 0) {
								al.add(new WrongValueException(txb1, "fill textbox 1"));
								txb1.focus();
							}
							if(txb2.getValue() == null || txb1.getValue().length() == 0)
								al.add(new WrongValueException(txb2, "fill textbox 2"));
						}catch(Exception e) {
							if(al.isEmpty())
								throw e;
						}
						if(al.size() > 0)
							throw new WrongValuesException(al.toArray(new WrongValueException[1]));
					}
				</zscript>
			</window>
		</zk>`,
	);
	const btn = page.locator("zk=$btn");
	const errorboxes = page.locator("zk=.z-errorbox");
	await btn.click();
	await expect(errorboxes).toHaveCount(2);
	await btn.click();
	await expect(errorboxes).toHaveCount(2);
	await btn.click();
	await expect(errorboxes).toHaveCount(2);
});
