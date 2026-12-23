import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1948963Test.scala.
test("B30-1948963", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:ol>
				<n:li>Type a time into the Timebox, then click the button, then you should not see any error box.</n:li>
			</n:ol>
			<window title="My First Window" border="normal" width="200px">
				<timebox id="time"/>
				<button label="validate" onClick="validate()"/>
				<zscript>
					void validate()
					{
						if(time.getValue() == null)
							throw new WrongValueException(time, &quot;Empty&quot;);
					}
				</zscript>
			</window>
		</zk>`,
	);
	const timebox = page.locator("zk=@timebox");
	const real = timebox.locator("zkn=real"); // its input
	await real.focus();
	await timebox.locator("zkn=btn-up").click(); // its up arrow
	await blurField(real);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
});
