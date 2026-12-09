import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823236Test.scala.
test("B30-1823236", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				1. Watch the listbox headers, there should be two headers (header1, header2) there.<br/>
				2. Press add item button, you should see first0 and last0 as the first Listitem. But the header2 appear and gone immediately. (IE show horizontal and vertical scrollbar).<br/>
				3. Press invalidate will correct the case.<br/>
				NOTE: The mentioned bug occurs only if you add item via ListModel and ListDataEvent. If you add Listitem and listcells directly, it works ok.<br/>
			]]></html>
			<zscript>
				int count = 0;
				List lst = new ArrayList(10);
				ListModel lm = new ListModelList(lst);

				class Person {
					String fn;
					String ln;
					public Person(String f, String l) {
						fn = f;
						ln = l;
					}
					public getFn() {
						return fn;
					}
					public getLn() {
						return ln;
					}
				}

				public class Rend implements ListitemRenderer {
					public void render(Listitem item, java.lang.Object data, int index)  {
						new Listcell(data.getFn()).setParent(item);
						new Listcell(data.getLn()).setParent(item);
					}
				}

				ListitemRenderer rend = new Rend();
			</zscript>
			<listbox id="lb" width="200px" model="\${lm}" itemRenderer="\${rend}">
				<listhead>
					<listheader id="h1" label="header1"/>
					<listheader id="h2" label="header2"/>
				</listhead>
			</listbox>
			<button id="btn" label="add item">
				<attribute name="onClick">
					((List)lb.getModel()).add(new Person("first"+count, "last"+count));
					++count;
				</attribute>
			</button>
			<button label="invalidate" onClick="lb.invalidate()"/>
		</zk>`,
	);
	const lb = page.locator("zk=$lb");
	const h1 = page.locator("zk=$h1");
	const h2 = page.locator("zk=$h2");
	const head = lb.locator("zkn=head"); // its header area
	const body = lb.locator("zkn=body"); // its scrolling area
	const cave = lb.locator("zkn=cave"); // the table of its rows
	await expect(h1).toBeVisible();
	await expect(h2).toBeVisible();
	await expect(measure(h1, "height")).toBeGreaterThan(10);
	await expect(measure(h1, "width")).toBeGreaterThan(30);
	await expect(measure(h2, "height")).toBeGreaterThan(10);
	await expect(measure(h2, "width")).toBeGreaterThan(30);
	await expect.poll(async () => (await measure(lb, "width")) - (await measure(head, "outerWidth"))).toBe(0);
	await page.locator("zk=$btn").click();
	await expect(lb).toContainText("first0"); // the click's change has arrived
	const lbHeight = await measure(lb, "height");
	const partsHeight = (await measure(head, "outerHeight")) + (await measure(body, "outerHeight"));
	// each height is read in whole pixels, so the two parts can add up to 1 px less than the whole
	await expectEqualWithin(lbHeight, partsHeight, 1);
	await expect(measure(body, "height")).not.toBe(0);
	await expect.poll(async () => (await measure(body, "outerHeight")) - (await measure(cave, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(body, "outerWidth")) - (await measure(cave, "outerWidth"))).toBe(0);
});
