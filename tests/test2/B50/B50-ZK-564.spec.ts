import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_564Test.scala.
test("B50-ZK-564", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox id="vb" apply="org.zkoss.zktest.test2.B50_ZK_564_Composer">
				<div>1. click the "Add" to add the tree nodes. </div>
				<div>2. click the "Clone by Serialization" to copy another Tree.</div>
				<div>3. You should see a copied tree is the same as the origin one and no error dialog appears.</div>
				<div>
					<button label="Add" id="add"/>
				</div>
				<tree id="tree" />

				<button label="Clone by Serialization" id="clone">
					<attribute name="onClick"><![CDATA[{
						import java.io.*;
						ByteArrayOutputStream boa = new ByteArrayOutputStream();
						new ObjectOutputStream(boa).writeObject(tree);
						byte[] bs = boa.toByteArray();
						Object l = new ObjectInputStream(new ByteArrayInputStream(bs)).readObject();
						l.setId("tree" + vb.getChildren().size());
						vb.insertBefore(l, self);
						vb.insertBefore(new Label(bs.length+" bytes copied"), self);
					}]]></attribute>
				</button>
			</vbox>
		</zk>`,
	);
	await page.locator("zk=$add").click();
	await page.locator("zk=.z-messagebox-window .z-button").click();
	await page.locator("zk=$clone").click();
	await expect(page.locator("zk=.z-label:contains(bytes copied)")).toBeVisible(); // the click's change has arrived

	await expect(
		page.locator("zk=div:contains(java.io.NotSerializableException)"),
		"NotSerializableException suohld not occur",
	).toHaveCount(0);
});
