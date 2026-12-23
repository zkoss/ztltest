import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1921891Test.scala.
test("B30-1921891", async ({ page }) => {
	await runZTL(
		`<window>
			Click <button label="move" onClick="lb.insertBefore(li, li)"/>
			and nothing shall happens (correct).
			In 3.0.3 or earlier, ClassCastException is thrown - it is incorrect.
			<listbox id="lb" multiple="true" width="300px">
				<listhead>
					<listheader label="Country/Area"/>
					<listheader align="right" label="Visits"/>
					<listheader align="right" label="%"/>
				</listhead>
				<listitem id="li">
					<listcell label="United States"/>
					<listcell label="5,093"/>
					<listcell label="19.39%"/>
				</listitem>
				<listfoot>
					<listfooter label="Total 132"/>
					<listfooter label="26,267"/>
					<listfooter label="100.00%"/>
				</listfoot>
			</listbox>
		</window>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator('zk=@window[title="ZK Test"]')).toHaveCount(0);
});
