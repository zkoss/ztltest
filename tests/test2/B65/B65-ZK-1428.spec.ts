import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1428Test.scala.
test("B65-ZK-1428", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="Hello World!!" border="normal">
				<label multiline="true">
                        Click the three "remove" button, should not see any error message.
                      </label>
				<zscript><![CDATA[
					import org.zkoss.zul.*;
					import java.util.*;
					List items = new ArrayList();
					for (int i = 0; i<5; i++)
						items.add("Item " + i);
					ListModelList model1 = new ListModelList(items);
					ListModelList model2 = new ListModelList(items);
					ListModelList model3 = new ListModelList(items);
					model1.setMultiple(true);
					model2.setMultiple(true);
					model3.setMultiple(true);
					int size = model1.getSize();
					model1.setSelection(items.subList(size - 2, size));
					model2.setSelection(items.subList(size - 2, size));
					model3.setSelection(items.subList(size - 2, size));
				]]></zscript>
				<listbox id="buggyremove1" multiple="true" model="\${model1}"/>
				<button label="remove">
					<attribute name="onClick"><![CDATA[
						ListModel m = buggyremove1.getModel();
						m.remove(size - 1);
						self.setDisabled(true);
					]]></attribute>
				</button>
				<separator spacing="30px"/>
				<listbox id="buggyremove2" multiple="true" model="\${model2}"/>
				<button label="remove">
					<attribute name="onClick"><![CDATA[
						ListModel m = buggyremove2.getModel();
						for (Iterator it = m.iterator(); it.hasNext();) {
							String s = it.next();
							if (!s.equals("Item 0"))
								it.remove();
						}
						self.setDisabled(true);
					]]></attribute>
				</button>
				<separator spacing="30px"/>
				<listbox id="buggyremove3" multiple="true" model="\${model3}"/>
				<button label="remove">
					<attribute name="onClick"><![CDATA[
						ListModel m = buggyremove3.getModel();
						for (Iterator it = m.listIterator(); it.hasNext();) {
							String s = it.next();
							if (!s.equals("Item 0"))
								it.remove();
						}
						self.setDisabled(true);
					]]></attribute>
				</button>
			</window>
		</zk>`,
	);
	const remove1 = page.locator("zk=@button:eq(0)"); // the remove button under the first listbox
	const remove2 = page.locator("zk=@button:eq(1)"); // the remove button under the second listbox
	const remove3 = page.locator("zk=@button:eq(2)"); // the remove button under the third listbox
	await remove1.click();
	await expect(remove1).toBeDisabled(); // the click's change has arrived
	await remove2.click();
	await expect(remove2).toBeDisabled(); // the click's change has arrived
	await remove3.click();
	await expect(remove3).toBeDisabled(); // the click's change has arrived
	await expect(page.locator("zk=.z-errorbox"), "should not see any error message.").toHaveCount(0);
});
