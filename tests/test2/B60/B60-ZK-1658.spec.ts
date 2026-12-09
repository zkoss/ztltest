import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1658Test.scala.
test("B60-ZK-1658", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import java.util.*;
				import org.zkoss.zul.*;
				List listShop = new ArrayList();
				for (int i = 0; i < 100; i++)
					listShop.add("SHOP - " + i);
				ListModelList model = new ListModelList(listShop);
				ListSubModel submodel = (ListSubModel) ListModels.toListSubModel(model);
			]]></zscript>
			<window title="Chosen Box" border="normal">
				<label multiline="true">
		1. Type "S" in the input, and select one item.
		2. If you see the component disappeared, it is a bug.
		</label>
				<chosenbox id="cb" model="\${submodel}" width="400px" noResultsText="No such item - {0}" />
			</window>
		</zk>`,
	);
	const chosenbox = page.locator("zk=.z-chosenbox-input");
	await chosenbox.pressSequentially("S");
	await blurField(chosenbox);
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-chosenbox-option:eq(0)").click(); // "SHOP - 0"
	await waitResponse(); // the check below must see the reply

	await expect(chosenbox, "the component should not disappear").toHaveCount(1);
});
