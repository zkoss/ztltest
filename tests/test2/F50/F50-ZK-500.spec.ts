import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F50/F50_ZK_500Test.scala.
test("F50-ZK-500", async ({ page }) => {
	await runZTL(
		`<zk>
			<vlayout>
				1. You should see 1,234.57
				<hlayout>
					<decimalbox locale="en_US" value="1234.567"/>
					<doublebox locale="en_US" value="1234.567"/>
					<doublespinner locale="en_US" value="1234.567"/>
				</hlayout>
				2. You should see 1,234
				<hlayout>
					<intbox locale="en_US" value="1234"/>
					<longbox locale="en_US" value="1234"/>
					<spinner locale="en_US" value="1234"/>
				</hlayout>
				3. You should see 01,123.57
				<hlayout>
					<decimalbox locale="en_US" format="00,000.00" value="1234.567"/>
					<doublebox locale="en_US" format="00,000.00" value="1234.567"/>
					<doublespinner locale="en_US" format="00,000.00" value="1234.567"/>
				</hlayout>
				4. You should see 01,234.00
				<hlayout>
					<intbox locale="en_US" format="00,000.00" value="1234"/>
					<longbox locale="en_US" format="00,000.00" value="1234"/>
					<spinner locale="en_US" format="00,000.00" value="1234"/>
				</hlayout>
				<separator/>
				<div style="border:1px solid blue">
					5. You should see 1234.567
					<hlayout>
						<decimalbox id="inp1" value="1234.567"/>
						<doublebox id="inp2" value="1234.567"/>
						<doublespinner id="inp3" value="1234.567"/>
					</hlayout>
					6. You should see 1234
					<hlayout>
						<intbox id="inp4" value="1234"/>
						<longbox id="inp5" value="1234"/>
						<spinner id="inp6" value="1234"/>
					</hlayout>
					7. Please<button label="click me">
						<attribute name="onClick"><![CDATA[
							inp1.setLocale("en_US");
							inp2.setLocale("en_US");
							inp3.setLocale("en_US");
							inp4.setLocale("en_US");
							inp5.setLocale("en_US");
							inp6.setLocale("en_US");
						]]></attribute>
					</button>
					Then, the above 1234.567 will change to 1,234.57 and the 1234 will change to 1,234 (only inside the blue area)
				</div>
			</vlayout>
		</zk>`,
	);
	let value = "1,234.57";
	await expect(page.locator("zk=@decimalbox:eq(0)")).toHaveValue(value);
	await expect(page.locator("zk=@doublebox:eq(0)")).toHaveValue(value);
	await expect(page.locator("zk=@doublespinner:eq(0)").locator("zkn=real")).toHaveValue(value);

	value = "1,234";
	await expect(page.locator("zk=@intbox:eq(0)")).toHaveValue(value);
	await expect(page.locator("zk=@longbox:eq(0)")).toHaveValue(value);
	await expect(page.locator("zk=@spinner:eq(0)").locator("zkn=real")).toHaveValue(value);

	value = "01,234.57";
	await expect(page.locator("zk=@decimalbox:eq(1)")).toHaveValue(value);
	await expect(page.locator("zk=@doublebox:eq(1)")).toHaveValue(value);
	await expect(page.locator("zk=@doublespinner:eq(1)").locator("zkn=real")).toHaveValue(value);

	value = "01,234.00";
	await expect(page.locator("zk=@intbox:eq(1)")).toHaveValue(value);
	await expect(page.locator("zk=@longbox:eq(1)")).toHaveValue(value);
	await expect(page.locator("zk=@spinner:eq(1)").locator("zkn=real")).toHaveValue(value);

	value = "1234.567";
	await expect(page.locator("zk=@decimalbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@doublebox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@doublespinner:eq(2)").locator("zkn=real")).toHaveValue(value);

	value = "1234";
	await expect(page.locator("zk=@intbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@longbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@spinner:eq(2)").locator("zkn=real")).toHaveValue(value);

	await page.locator("zk=@button").click();
	value = "1,234.57";
	await expect(page.locator("zk=@decimalbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@doublebox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@doublespinner:eq(2)").locator("zkn=real")).toHaveValue(value);

	value = "1,234";
	await expect(page.locator("zk=@intbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@longbox:eq(2)")).toHaveValue(value);
	await expect(page.locator("zk=@spinner:eq(2)").locator("zkn=real")).toHaveValue(value);
});
