import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2961834Test.scala.
test("B50-2961834", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[ <ol> <li>Press "r" in combobox.</li> <li>Combobox
				shall select "Richard" automatically</li> <li>Press "Hello"
				button. If you see the combobox show "r" again, it is a
				Bug.</li> </ol> ]]>
			</html>
			<combobox id="mycombo" value="" constraint="strict, no empty">
				<comboitem id="i1" label="David" />
				<comboitem id="i2" label="Richard" />
				<comboitem id="i3" label="Tom" />
			</combobox>
			<button id="btn" label="Hello">
				<attribute name="onClick">
					new Comboitem("Henri").setParent(mycombo);
				</attribute>
			</button>
		</zk>`,
	);
	const real = page.locator("zk=$mycombo").locator("zkn=real"); // its input
	const comboInput = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await real.focus();
	await real.pressSequentially("R");
	await expect(comboInput).toHaveValue("Richard");
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(comboInput).toHaveValue("Richard");
});
