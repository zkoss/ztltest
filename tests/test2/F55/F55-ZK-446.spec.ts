import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F55/F55_ZK_446Test.scala.
test("F55-ZK-446", async ({ page }) => {
	await runZTL(
		`<zk>
			<div><![CDATA[
				Test code:
				<textbox instant="true" constraint="/[a-z]*/" />
			]]></div>
			<div>
				1. The onChange event should be fire upon typing (like onChanging).
			</div>
			<div>
				2. Both values (textbox and event) should be identical to the one in the textbox input.
			</div>
			<div>
				3. Value setting should respect constraint validation.
			</div>
			<div height="30px" />
			Input:
			<textbox id="tbx" instant="true" constraint="/[a-z]*/">
				<attribute name="onChange">
					lb.value = self.value;
					lb2.value = event.value;
					ib.value++;
				</attribute>
			</textbox>
			<div height="30px" />
			<div>
				onChange fired: <intbox id="ib" readonly="true" value="0" />
			</div>
			<div>
				Textbox value: <label id="lb" />
			</div>
			<div>
				Event value: <label id="lb2" />
			</div>
		</zk>`,
	);
	const tbx = page.locator("zk=$tbx");
	const ib = page.locator("zk=$ib");
	const lb = page.locator("zk=$lb");
	const lb2 = page.locator("zk=$lb2");

	const inputAndCheck = async (value: string, fired: string, shouldError: boolean) => {
		await tbx.pressSequentially(value);
		await page.waitForTimeout(500); // the change is sent 350 ms after the key, on a timer waitResponse() can't see
		await expectEqual(prop(lb, "innerHTML"), prop(lb2, "innerHTML"), "value should be identical");
		await expect(ib, "event should be fired if no error").toHaveValue(fired);
		await expect(page.locator("zk=.z-errorbox")).toHaveCount(shouldError ? 1 : 0);
	};

	await inputAndCheck("ab", "1", false);
	await inputAndCheck("cde", "2", false);
	await inputAndCheck("A", "2", true);
	await tbx.clear();
	await inputAndCheck("bc", "3", false);
	await inputAndCheck("123", "3", true);
});
